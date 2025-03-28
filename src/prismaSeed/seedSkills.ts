import prisma from '../config/prismaClient'
import runSeed from './runSeed'
import { SKILLS } from './data'

async function seedSkills() {
  await prisma.skill.deleteMany()

  for (const skill of SKILLS) {
    const existingSkill = await prisma.skill.findUnique({
      where: { name: skill }
    })

    if (!existingSkill) {
      await prisma.skill.create({
        data: { name: skill }
      })
    }
  }
}

runSeed(seedSkills)

export default seedSkills
