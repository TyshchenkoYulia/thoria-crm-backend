import { LinkName } from '@prisma/client'
import prisma from '../config/prismaClient'

async function seedProjectId() {
  const projects = await prisma.project.findMany()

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
    await prisma.projectLink.deleteMany({
      where: { projectId: project.id }
    })

    const data = linkList.map(({ name, url, isMain }) => ({
      name,
      url: `${url}${project.id}`,
      isMain,
      projectId: project.id
    }))

    await prisma.projectLink.createMany({
      data: data
    })
  }

  console.log(`Links created for ${projects.length} projects`)
}

async function runSeed(seedFn: () => Promise<void>) {
  try {
    await seedFn()
  } catch (error) {
    console.error('Error during seed:', error)
  } finally {
    await prisma.$disconnect()
  }
}

runSeed(seedProjectId)
export default seedProjectId
