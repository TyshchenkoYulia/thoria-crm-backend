import prisma from '../config/prismaClient'
import { LinkName } from '@prisma/client'
import { isValidUrl } from '../utils/validatorUrl'
import {
  GetLinkUrlResponseDto,
  LinkResponseDto
} from '../types/dto/response/ProjectLinkResponseDto'
import {
  CreateLinkDto,
  GetProjectLinkParamsDto,
  GetProjectParamsDto,
  UpdateProjectLinkDto
} from '../types/dto/request/ProjectLinkRequestDto'

const MAIN_LINKS: LinkName[] = [
  LinkName.Slack,
  LinkName.Telegram,
  LinkName.MicrosoftTeams
]

class ProjectLinkService {
  async getLinks(data: GetProjectParamsDto): Promise<LinkResponseDto[]> {
    const { projectId } = data

    const links = await prisma.projectLink.findMany({
      where: {
        projectId
      }
    })

    return links.map((link: any) => ({
      id: link.id,
      url: link.url,
      name: link.name,
      isMain: Boolean(link.isMain),
      comment: link.comment ?? ''
    }))
  }

  async createLink(
    projectData: GetProjectParamsDto,
    linkData: CreateLinkDto
  ): Promise<LinkResponseDto> {
    const { projectId } = projectData

    const mainLink = await prisma.projectLink.findFirst({
      where: { projectId, isMain: true }
    })

    if (!isValidUrl(linkData.url)) {
      throw new Error('Некоректний формат URL.')
    }

    // Валідація: якщо вказано isMain, переконатись, що name є в MAIN_LINKS
    if (linkData.isMain && !MAIN_LINKS.includes(linkData.name)) {
      throw new Error(
        'Тільки Slack, Telegram або Microsoft teams можуть бути головними.'
      )
    }

    let isMain = false

    // Якщо isMain явно вказано — використовуємо його (вже перевірено на MAIN_LINKS)
    if (linkData.isMain) {
      isMain = true
    }

    // Якщо головного ще немає, і назва з MAIN_LINKS — встановлюємо як головне
    if (!mainLink && MAIN_LINKS.includes(linkData.name)) {
      isMain = true
    }

    // Якщо нове посилання буде головним — зняти isMain з усіх інших
    if (isMain) {
      await prisma.projectLink.updateMany({
        where: { projectId },
        data: { isMain: false }
      })
    }

    const newLink = await prisma.projectLink.create({
      data: {
        url: linkData.url,
        name: linkData.name,
        isMain,
        comment: linkData.comment || '',
        project: { connect: { id: projectId } }
      }
    })

    return {
      id: newLink.id,
      url: newLink.url,
      name: newLink.name,
      isMain: Boolean(newLink.isMain),
      comment: newLink.comment || ''
    }
  }

  async updateLink(data: UpdateProjectLinkDto): Promise<LinkResponseDto> {
    const { projectId, linkId, url, name, isMain, comment } = data

    const link = await prisma.projectLink.findFirst({
      where: { id: linkId, projectId }
    })

    if (!link) {
      throw new Error('Посилання не знайдено.')
    }

    const newIsMain = isMain ?? link.isMain
    const newName = name ?? link.name

    // Якщо нове значення isMain = true, перевірити, що name є в MAIN_LINKS
    if (newIsMain && !MAIN_LINKS.includes(newName)) {
      throw new Error(
        'Тільки SLACK, TELEGRAM або MICROSOFT_TEAMS можуть бути головними.'
      )
    }

    // Якщо посилання стає головним — зняти прапорець з усіх інших
    if (newIsMain) {
      await prisma.projectLink.updateMany({
        where: {
          projectId,
          NOT: { id: linkId }
        },
        data: { isMain: false }
      })
    }

    const updatedLink = await prisma.projectLink.update({
      where: { id: linkId },
      data: {
        url: url ?? link.url,
        name: newName,
        isMain: newIsMain,
        comment: comment || ''
      }
    })

    // Перевірити, що хоча б одне головне посилання існує
    const hasMain = await prisma.projectLink.findFirst({
      where: { projectId, isMain: true }
    })

    if (!hasMain) {
      throw new Error('Проєкт повинен мати хоча б одне головне посилання.')
    }

    return {
      id: updatedLink.id,
      url: updatedLink.url,
      name: updatedLink.name,
      isMain: Boolean(updatedLink.isMain),
      comment: updatedLink.comment || ''
    }
  }

  async getLinkUrl(
    data: GetProjectLinkParamsDto
  ): Promise<GetLinkUrlResponseDto> {
    const { projectId, linkId } = data
    const link = await prisma.projectLink.findFirstOrThrow({
      where: { id: linkId, projectId }
    })

    return { url: link.url }
  }

  async copyLink(data: GetProjectLinkParamsDto): Promise<LinkResponseDto> {
    const { projectId, linkId } = data

    const existingLink = await prisma.projectLink.findFirst({
      where: { id: linkId, projectId }
    })

    if (!existingLink) {
      throw new Error('Посилання для копіювання не знайдено.')
    }

    const copiedLink = await prisma.projectLink.create({
      data: {
        url: existingLink.url,
        name: `${existingLink.name}`,
        isMain: false,
        comment: existingLink.comment || '',
        project: { connect: { id: projectId } }
      }
    })

    return {
      id: copiedLink.id,
      url: copiedLink.url,
      name: copiedLink.name,
      isMain: Boolean(copiedLink.isMain),
      comment: copiedLink.comment || ''
    }
  }

  async deleteLink(
    data: GetProjectLinkParamsDto
  ): Promise<LinkResponseDto | void> {
    const { projectId, linkId } = data

    const link = await prisma.projectLink.findFirst({
      where: { id: linkId, projectId }
    })

    if (!link) {
      throw new Error('Посилання не знайдено або не належить проєкту.')
    }

    // Якщо посилання головне
    if (link.isMain) {
      // Шукаємо альтернативу серед допустимих головних типів
      const alternative = await prisma.projectLink.findFirst({
        where: {
          projectId,
          id: { not: linkId },
          name: { in: MAIN_LINKS } // важливо: тільки дозволені типи
        },
        orderBy: { id: 'asc' }
      })

      if (!alternative) {
        throw new Error(
          'Неможливо видалити головне посилання — відсутня альтернатива.'
        )
      }

      // Робимо альтернативу головною
      await prisma.projectLink.update({
        where: { id: alternative.id },
        data: { isMain: true }
      })

      // Поточне посилання — знімаємо статус головного, не видаляємо
      await prisma.projectLink.update({
        where: { id: link.id },
        data: { isMain: false }
      })

      return
    }

    // Якщо не головне — видаляємо
    await prisma.projectLink.delete({
      where: { id: linkId }
    })
  }
}

export default ProjectLinkService
