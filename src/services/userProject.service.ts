import prisma from '../config/prismaClient'
import { UserProject } from '../types/dto/UserProjectDto'
import ApiError from '../utils/ApiError'

export default class UserProjectService {
  async addUserToProject(user_id: number, project_id: number) {
    // Перевіряємо чи існує такий юзер
    const existing = await prisma.userProject.findUnique({
      where: {
        user_id_project_id: {
          user_id,
          project_id
        }
      }
    })

    if (existing) {
      throw new ApiError(400, 'Користувач вже доданий до проєкту')
    }

    const userProject = await prisma.userProject.create({
      data: { user_id, project_id }
    })

    return userProject
  }

  async getUsersByProject(projectId: number): Promise<UserProject[]> {
    const userProjects = await prisma.userProject.findMany({
      where: { project_id: projectId },
      include: {
        user: {
          include: {
            positions: { include: { position: true } }
          }
        }
      }
    })

    return userProjects.map((up) => ({
      id: up.user.id,
      firstName: up.user.firstName,
      lastName: up.user.lastName,
      position: up.user.positions[0]?.position.name ?? null,
      userPhoto: up.user.userPhoto ?? null
    }))
  }

  async getUserProject(
    user_id: number,
    project_id: number
  ): Promise<UserProject> {
    const userProject = await prisma.userProject.findUnique({
      where: {
        user_id_project_id: { user_id, project_id }
      },
      include: {
        user: {
          include: {
            positions: { include: { position: true } }
          }
        }
      }
    })

    if (!userProject) {
      throw new Error('UserProject not found')
    }

    return {
      id: userProject.user.id,
      firstName: userProject.user.firstName,
      lastName: userProject.user.lastName,
      position: userProject.user.positions[0]?.position.name ?? null,
      userPhoto: userProject.user.userPhoto ?? null
    }
  }

  async deleteUserFromProject(user_id: number, project_id: number) {
    await prisma.userProject.delete({
      where: {
        user_id_project_id: { user_id, project_id }
      }
    })

    return { message: 'Учасника видалено з проекту' }
  }
}
