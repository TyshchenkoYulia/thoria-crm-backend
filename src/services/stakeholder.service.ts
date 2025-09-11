import prisma from '../config/prismaClient'
import {
  StakeholderShort,
  Stakeholders
} from '../types/dto/request/ProjectRequestDto'

export class StakeholderService {
  async createStakeholder(
    stakeholderData: {
      email: string
      firstName: string
      lastName: string
      phone: string
    },
    projectId: number
  ): Promise<Stakeholders> {
    // Створюємо стейкхолдера
    const stakeholder = await prisma.stakeholder.create({
      data: stakeholderData
    })

    // Прив'язуємо його до проєкту
    await prisma.projectToStakeholder.create({
      data: {
        projectId,
        stakeholderId: stakeholder.id
      }
    })

    return {
      id: stakeholder.id,
      email: stakeholder.email,
      firstName: stakeholder.firstName,
      lastName: stakeholder.lastName,
      phone: stakeholder.phone
    }
  }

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

  async deleteStakeholder(
    stakeholderId: number,
    projectId: number
  ): Promise<void> {
    // Видаляємо зв'язок між проектом і стейкхолдером
    await prisma.projectToStakeholder.deleteMany({
      where: {
        stakeholderId,
        projectId
      }
    })

    // Видаляємо самого стейкхолдера
    await prisma.stakeholder.delete({
      where: { id: stakeholderId }
    })
  }
}

export default StakeholderService
