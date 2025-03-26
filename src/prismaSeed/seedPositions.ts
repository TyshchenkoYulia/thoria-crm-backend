import prisma from '../config/prismaClient'
import { CategoryEnum } from '@prisma/client'
import {
  POSITIONS_DEVELOPMENT,
  POSITIONS_MANAGEMENT,
  POSITIONS_DESIGN,
  POSITIONS_MARKETING,
  POSITIONS_OTHERS
} from './data'

// async function seedPositions() {
//   await prisma.position.deleteMany()
//   console.log('posi')
//   for (const position of POSITIONS_DEVELOPMENT) {
//     const existingPosition = await prisma.position.findUnique({
//       where: { name: position }
//     })

//     if (!existingPosition) {
//       await prisma.position.create({
//         data: {
//           name: position,
//           category: 'DEVELOPMENT'
//         }
//       })
//     }
//   }
//   console.log('разработка')

//   for (const position of POSITIONS_MANAGEMENT) {
//     await prisma.position.create({
//       data: {
//         name: position,
//         category: 'MANAGEMENT'
//       }
//     })
//   }
//   console.log('Менеджмент')

//   for (const position of POSITIONS_DESIGN) {
//     await prisma.position.create({
//       data: {
//         name: position,
//         category: 'DESIGN'
//       }
//     })
//   }
//   console.log('Дизайн')

//   for (const position of POSITIONS_MARKETING) {
//     await prisma.position.create({
//       data: {
//         name: position,
//         category: 'MARKETING'
//       }
//     })
//   }
//   console.log('Маркетинг')

//   for (const position of POSITIONS_OTHERS) {
//     await prisma.position.create({
//       data: {
//         name: position,
//         category: 'OTHERS'
//       }
//     })
//   }
//   console.log('Інші')

//   console.log('posit seeded successfully!')
// }

async function seedPositions() {
  await prisma.position.deleteMany()
  console.log('Positions deleted')

  const positionCategories: Record<CategoryEnum, string[]> = {
    DEVELOPMENT: POSITIONS_DEVELOPMENT,
    MANAGEMENT: POSITIONS_MANAGEMENT,
    DESIGN: POSITIONS_DESIGN,
    MARKETING: POSITIONS_MARKETING,
    OTHERS: POSITIONS_OTHERS
  }
  console.log(Object.entries(positionCategories))

  for (const [category, positions] of Object.entries(positionCategories)) {
    const positionData = positions.map((name) => ({
      name,
      category: category as CategoryEnum
    }))
    console.log(positionData)
    await prisma.position.createMany({
      data: positionData,
      skipDuplicates: true // Предотвращает ошибку, если позиции уже есть
    })

    console.log(`${category} positions seeded`)
  }

  console.log('All positions seeded successfully!')
}

seedPositions()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

export default seedPositions
