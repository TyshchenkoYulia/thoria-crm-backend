import prisma from '../config/prismaClient'
import runSeed from './runSeed'
import { SECTOR } from './data'

async function seedSectors() {
  await prisma.sector.deleteMany()

  for (const sector of SECTOR) {
    const existingSector = await prisma.sector.findUnique({
      where: { name: sector }
    })

    if (!existingSector) {
      await prisma.sector.create({
        data: { name: sector }
      })
    }
  }
}

runSeed(seedSectors)

export default seedSectors
