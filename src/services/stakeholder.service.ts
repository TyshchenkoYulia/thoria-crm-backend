import prisma from '../config/prismaClient'
import { StakeholderShort, Stakeholders } from '../types/dto/ProjectIdDto'

export class StakeholderService {
  async getStakeholders(projectId: number): Promise<StakeholderShort[]> {
    const projectStakeholders = await prisma.projectToStakeholder.findMany({
      where: {
        projectId: projectId
      },
      include: {
        stakeholder: {
          select: {
            id: true,
            firstName: true,
            lastName: true
          }
        }
      }
    })

    return projectStakeholders.map(({ stakeholder }: any) => stakeholder)
  }

  async getStakeholderById(id: number): Promise<Stakeholders> {
    const stakeholder = await prisma.stakeholder.findUnique({
      where: { id }
    })

    if (!stakeholder) {
      throw new Error('Стейкхолдер не знайдений.')
    }

    return {
      id: stakeholder.id,
      email: stakeholder.email,
      firstName: stakeholder.firstName,
      lastName: stakeholder.lastName,
      phone: stakeholder.phone
    }
  }
}

export default StakeholderService
