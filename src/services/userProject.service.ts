import prisma from '../config/prismaClient'
import { UserProject } from '../types/dto/UserProjectDto'
import ApiError from '../utils/ApiError'

export default class UserProjectService {
  async addUserToProject(
    user_id: number,
    project_id: number,
    position_id: number
  ): Promise<UserProject> {
    const existing = await prisma.userProjectPosition.findUnique({
      where: {
        user_id_project_id_position_id: {
          user_id,
          project_id,
          position_id
        }
      }
    })

    if (existing) {
      throw new ApiError(400, 'Користувач вже доданий до проєкту')
    }

    // Створення зв’язку
    await prisma.userProjectPosition.create({
      data: { user_id, project_id, position_id }
    })

    // 🔼 ЗБІЛЬШЕННЯ positionCurrent на 1
    await prisma.projectPosition.update({
      where: {
        projectId_positionId: {
          projectId: project_id,
          positionId: position_id
        }
      },
      data: {
        positionCurrent: {
          increment: 1
        }
      }
    })

    const userProject = await prisma.userProjectPosition.findUnique({
      where: {
        user_id_project_id_position_id: {
          user_id,
          project_id,
          position_id
        }
      },
      include: {
        user: true,
        position: true
      }
    })

    if (!userProject) {
      throw new Error('UserProject not found after creation')
    }

    return {
      id: userProject.user.id,
      firstName: userProject.user.firstName,
      lastName: userProject.user.lastName,
      position: userProject.position?.name ?? null,
      userPhoto: userProject.user.userPhoto ?? null
    }
  }

  async getUsersByProject(projectId: number): Promise<UserProject[]> {
    const userProjects = await prisma.userProjectPosition.findMany({
      where: { project_id: projectId },
      include: {
        user: true,
        position: true
      }
    })

    return userProjects.map((up) => ({
      id: up.user.id,
      firstName: up.user.firstName,
      lastName: up.user.lastName,
      position: up.position?.name ?? null,
      userPhoto: up.user.userPhoto ?? null
    }))
  }

  async getUserProject(
    user_id: number,
    project_id: number,
    position_id: number
  ): Promise<UserProject> {
    const userProject = await prisma.userProjectPosition.findUnique({
      where: {
        user_id_project_id_position_id: {
          user_id,
          project_id,
          position_id
        }
      },
      include: {
        user: true,
        position: true
      }
    })

    if (!userProject) {
      throw new Error('UserProject not found')
    }

    return {
      id: userProject.user.id,
      firstName: userProject.user.firstName,
      lastName: userProject.user.lastName,
      position: userProject.position?.name ?? null,
      userPhoto: userProject.user.userPhoto ?? null
    }
  }

  async deleteUserFromProject(
    user_id: number,
    project_id: number,
    position_id: number
  ) {
    // ❗ Видаляємо зв’язок
    await prisma.userProjectPosition.delete({
      where: {
        user_id_project_id_position_id: {
          user_id,
          project_id,
          position_id
        }
      }
    })

    // 🔽 ЗМЕНШЕННЯ positionCurrent на 1 (але не нижче 0)
    const currentPosition = await prisma.projectPosition.findUnique({
      where: {
        projectId_positionId: {
          projectId: project_id,
          positionId: position_id
        }
      },
      select: {
        positionCurrent: true
      }
    })

    if (currentPosition && currentPosition.positionCurrent > 0) {
      await prisma.projectPosition.update({
        where: {
          projectId_positionId: {
            projectId: project_id,
            positionId: position_id
          }
        },
        data: {
          positionCurrent: {
            decrement: 1
          }
        }
      })
    }

    return { message: 'Учасника видалено з проєкту' }
  }
}
