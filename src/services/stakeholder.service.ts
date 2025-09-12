import prisma from '../config/prismaClient'
import {
  DeleteStakeholderParamsDto,
  GetProjectParamsDto,
  GetStakeholderParamsDto
} from '../types/dto/request/StakeholdersRequestDto'
import {
  CreateStakeholderResponseDto,
  StakeholderResponseDto,
  StakeholderShortResponseDto
} from '../types/dto/response/StakeholdersResponseDto'

export class StakeholderService {
  async createStakeholder(
    stakeholderData: CreateStakeholderResponseDto,
    data: GetProjectParamsDto
  ): Promise<CreateStakeholderResponseDto> {
    const { projectId } = data

    // Шукаємо стейкхолдера по email
    let stakeholder = await prisma.stakeholder.findUnique({
      where: { email: stakeholderData.email }
    })

    // Якщо немає — створюємо
    if (!stakeholder) {
      stakeholder = await prisma.stakeholder.create({
        data: stakeholderData
      })
    }

    // Перевіряємо, чи вже є прив’язка цього стейкхолдера до проєкту
    const existingRelation = await prisma.projectToStakeholder.findUnique({
      where: {
        projectId_stakeholderId: {
          projectId,
          stakeholderId: stakeholder.id
        }
      }
    })

    if (existingRelation) {
      throw new Error(
        `Стейкхолдер з email "${stakeholder.email}" вже доданий до цього проєкту`
      )
    }

    // Створюємо зв’язок
    await prisma.projectToStakeholder.create({
      data: {
        projectId,
        stakeholderId: stakeholder.id
      }
    })

    return {
      id: stakeholder.id,
      email: stakeholder.email,
      firstName: stakeholder.firstName,
      lastName: stakeholder.lastName,
      phone: stakeholder.phone
    }
  }

  async getStakeholdersByProjectId(
    data: GetProjectParamsDto
  ): Promise<StakeholderShortResponseDto[]> {
    const projectStakeholders = await prisma.projectToStakeholder.findMany({
      where: {
        projectId: data.projectId
      },
      include: {
        stakeholder: {
          select: {
            id: true,
            firstName: true,
            lastName: true
          }
        }
      }
    })

    return projectStakeholders.map((ps) => ({
      id: ps.stakeholder.id,
      firstName: ps.stakeholder.firstName,
      lastName: ps.stakeholder.lastName
    }))
  }

  async getStakeholderById(
    data: GetStakeholderParamsDto
  ): Promise<StakeholderResponseDto> {
    const { stakeholderId } = data
    const stakeholder = await prisma.stakeholder.findUnique({
      where: { id: stakeholderId }
    })

    if (!stakeholder) {
      throw new Error('Стейкхолдер не знайдений.')
    }

    return {
      id: stakeholder.id,
      email: stakeholder.email,
      firstName: stakeholder.firstName,
      lastName: stakeholder.lastName,
      phone: stakeholder.phone
    }
  }

  async deleteStakeholder(data: DeleteStakeholderParamsDto): Promise<void> {
    const { stakeholderId, projectId } = data
    const relation = await prisma.projectToStakeholder.findUnique({
      where: {
        projectId_stakeholderId: { projectId, stakeholderId }
      }
    })

    if (!relation) {
      throw new Error('Стейкхолдер не прив’язаний до цього проєкту')
    }

    await prisma.projectToStakeholder.delete({
      where: {
        projectId_stakeholderId: { projectId, stakeholderId }
      }
    })
  }
}

export default StakeholderService
