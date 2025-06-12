import { PrismaClient, LinkName } from '@prisma/client'

const prisma = new PrismaClient()

async function seedProjectLinks() {
  const projects = await prisma.project.findMany()

  const linkList = [
    {
      name: LinkName.Telegram,
      url: 'https://telegram.com/project-',
      isMain: false
    },
    {
      name: LinkName.Figma,
      url: 'https://figma.com/project-',
      isMain: false
    },
    {
      name: LinkName.Jira,
      url: 'https://jira.com/project-',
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

    await prisma.projectLink.createMany({ data })
  }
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

runSeed(seedProjectLinks)

export default seedProjectLinks
