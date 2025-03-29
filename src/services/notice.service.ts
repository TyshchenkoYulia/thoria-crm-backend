import prisma from '../config/prismaClient'

export class NoticeService {
  static async skills() {
    const skillsData = await prisma.skill.findMany()

    return skillsData
  }
}
