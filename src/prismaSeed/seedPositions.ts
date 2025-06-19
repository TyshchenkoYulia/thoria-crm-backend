import { PrismaClient } from '@prisma/client'
import { CategoryPosition } from './data'
import runSeed from './runSeed'

const prisma = new PrismaClient()

async function seedPositions() {
  await prisma.position.deleteMany()

  const positionData = [
    {
      name: 'Backend Developer',
      category: CategoryPosition.Development,
      positionTotal: 1,
      positionCurrent: 0
    },
    {
      name: 'Frontend Developer',
      category: CategoryPosition.Development,
      positionTotal: 1,
      positionCurrent: 0
    },
    {
      name: 'Project Manager',
      category: CategoryPosition.Management,
      positionTotal: 1,
      positionCurrent: 0
    },
    {
      name: 'Product Owner',
      category: CategoryPosition.Management,
      positionTotal: 1,
      positionCurrent: 0
    },
    {
      name: 'UI Designer',
      category: CategoryPosition.Design,
      positionTotal: 1,
      positionCurrent: 0
    },
    {
      name: 'UX Researcher',
      category: CategoryPosition.Design,
      positionTotal: 1,
      positionCurrent: 0
    },
    {
      name: 'SEO Specialist',
      category: CategoryPosition.Marketing,
      positionTotal: 1,
      positionCurrent: 0
    },
    {
      name: 'Content Manager',
      category: CategoryPosition.Marketing,
      positionTotal: 1,
      positionCurrent: 0
    },
    {
      name: 'Business Analyst',
      category: CategoryPosition.Others,
      positionTotal: 1,
      positionCurrent: 0
    }
  ]

  await prisma.position.createMany({
    data: positionData,
    skipDuplicates: true
  })
}

seedPositions()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect())

runSeed(seedPositions)

export default seedPositions
