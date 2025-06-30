import { PrismaClient } from '@prisma/client'
import { CategoryPosition } from './data'
import runSeed from './runSeed'

const prisma = new PrismaClient()

async function seedPositions() {
  await prisma.position.deleteMany()

  const positionData = [
    {
      name: 'Backend Developer',
      category: CategoryPosition.development,
      positionTotal: 1,
      positionCurrent: 0
    },
    {
      name: 'Frontend Developer',
      category: CategoryPosition.development,
      positionTotal: 1,
      positionCurrent: 0
    },
    {
      name: 'Project Manager',
      category: CategoryPosition.management,
      positionTotal: 1,
      positionCurrent: 0
    },
    {
      name: 'Product Owner',
      category: CategoryPosition.management,
      positionTotal: 1,
      positionCurrent: 0
    },
    {
      name: 'UI Designer',
      category: CategoryPosition.design,
      positionTotal: 1,
      positionCurrent: 0
    },
    {
      name: 'UX Researcher',
      category: CategoryPosition.design,
      positionTotal: 1,
      positionCurrent: 0
    },
    {
      name: 'SEO Specialist',
      category: CategoryPosition.marketing,
      positionTotal: 1,
      positionCurrent: 0
    },
    {
      name: 'Content Manager',
      category: CategoryPosition.marketing,
      positionTotal: 1,
      positionCurrent: 0
    },
    {
      name: 'Business Analyst',
      category: CategoryPosition.others,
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
