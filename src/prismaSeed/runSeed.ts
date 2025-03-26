import prisma from '../config/prismaClient'

async function runSeed(seedFunction: () => Promise<void>) {
  try {
    await seedFunction()
    console.log('Seeding completed successfully!')
  } catch (e) {
    console.error('Seeding error:', e)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

export default runSeed
