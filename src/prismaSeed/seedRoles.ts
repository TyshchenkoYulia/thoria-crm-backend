import prisma from '../config/prismaClient'
import runSeed from './runSeed'
import { POSITIONS } from './data'

async function seedRoles() {
  await prisma.roleRegister.deleteMany()

  for (const role of POSITIONS) {
    const existingRole = await prisma.roleRegister.findUnique({
      where: { name: role }
    })

    if (!existingRole) {
      await prisma.roleRegister.create({
        data: { name: role }
      })
    }
  }
}

runSeed(seedRoles)

export default seedRoles
