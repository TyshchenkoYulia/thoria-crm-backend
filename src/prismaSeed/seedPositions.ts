//import { CategoryEnum } from '@prisma/client'
type CategoryEnum =
  | 'DEVELOPMENT'
  | 'MANAGEMENT'
  | 'DESIGN'
  | 'MARKETING'
  | 'OTHERS'
import prisma from '../config/prismaClient'
import {
  POSITIONS_DESIGN,
  POSITIONS_DEVELOPMENT,
  POSITIONS_MANAGEMENT,
  POSITIONS_MARKETING,
  POSITIONS_OTHERS
} from './data'
import runSeed from './runSeed'

async function seedPositions() {
  await prisma.position.deleteMany()

  const positionCategories: Record<CategoryEnum, string[]> = {
    DEVELOPMENT: POSITIONS_DEVELOPMENT,
    MANAGEMENT: POSITIONS_MANAGEMENT,
    DESIGN: POSITIONS_DESIGN,
    MARKETING: POSITIONS_MARKETING,
    OTHERS: POSITIONS_OTHERS
  }

  for (const [category, positions] of Object.entries(positionCategories)) {
    const positionData = positions.map((name) => ({
      name,
      category: category as CategoryEnum
    }))

    await prisma.position.createMany({
      data: positionData,
      skipDuplicates: true // Предотвращает ошибку, если позиции уже есть
    })
  }
}

runSeed(seedPositions)

export default seedPositions
