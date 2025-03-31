import prisma from '../config/prismaClient'

export class NoticeService {
  static async skills() {
    const skillsData = await prisma.skill.findMany()
    return skillsData
  }

  static async rolesRegister() {
    const rolesRegisterData = await prisma.roleRegister.findMany()
    return rolesRegisterData
  }

  static async position() {
    const positionData = await prisma.position.findMany()
    return positionData
  }

  static async sector() {
    const sectorData = await prisma.sector.findMany()
    return sectorData
  }
}
