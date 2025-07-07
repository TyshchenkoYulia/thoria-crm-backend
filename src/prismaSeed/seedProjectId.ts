import { LinkName } from '@prisma/client'
import prisma from '../config/prismaClient'
import runSeed from './runSeed'

async function seedProjectId() {
  const projects = await prisma.project.findMany()

  const goals = [
    'Надати людям цікаву та корисну інформацію.',
    'Забезпечити хорошим настроєм.',
    'Зробити їхнє життя веселим та змістовним.',
    'Допомогти знайти сенс життя… або принаймні кнопку «назад».'
  ]

  const linkList = [
    {
      name: LinkName.Slack,
      url: 'https://slack.com/project',
      isMain: true
    },
    {
      name: LinkName.GitHub,
      url: 'https://github.com/project',
      isMain: false
    },
    {
      name: LinkName.Slack,
      url: 'https://slack.com/project',
      isMain: false
    },
    {
      name: LinkName.Figma,
      url: 'https://figma.com/project',
      isMain: false
    }
  ]

  for (const project of projects) {
    // Очищення попередніх лінків
    await prisma.projectLink.deleteMany({
      where: { projectId: project.id }
    })

    // Створення нових лінків
    const data = linkList.map(({ name, url, isMain }) => ({
      name,
      url: `${url}${project.id}`,
      isMain,
      projectId: project.id
    }))

    await prisma.projectLink.createMany({
      data: data
    })

    // 🆕 Додавання цілей
    await prisma.project.update({
      where: { id: project.id },
      data: { goals }
    })
  }

  console.log(`Links and goals created for ${projects.length} projects`)
}
runSeed(seedProjectId)

export default seedProjectId
