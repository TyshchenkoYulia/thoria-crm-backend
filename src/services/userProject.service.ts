import prisma from '../config/prismaClient'
import {
  addUserToProjectDto,
  DeleteUserFromProjectDto,
  GetUserProjectDto,
  GetUsersByProjectDto
} from '../types/dto/request/UserProjectRequestDto'
import {
  DeleteUserFromProjectResponseDto,
  UserProjectResponseDto
} from '../types/dto/response/UserProjectResponseDto'
import ApiError from '../utils/ApiError'

export default class UserProjectService {
  async addUserToProject(
    data: addUserToProjectDto
  ): Promise<UserProjectResponseDto> {
    const { user_id, project_id, position_id } = data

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

    // Перевірка звʼязку проект-позиція
    const projectPosition = await prisma.projectPosition.findUnique({
      where: {
        projectId_positionId: {
          projectId: project_id,
          positionId: position_id
        }
      }
    })

    if (!projectPosition) {
      throw new ApiError(400, 'Ця позиція не привʼязана до проєкту')
    }

    // Створення зв’язку
    await prisma.userProjectPosition.create({
      data: { user_id, project_id, position_id }
    })

    // ЗБІЛЬШЕННЯ positionCurrent на 1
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

  async getUsersByProject(
    data: GetUsersByProjectDto
  ): Promise<UserProjectResponseDto[]> {
    const { projectId } = data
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
    data: GetUserProjectDto
  ): Promise<UserProjectResponseDto> {
    const { user_id, project_id, position_id } = data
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
    data: DeleteUserFromProjectDto
  ): Promise<DeleteUserFromProjectResponseDto> {
    const { user_id, project_id, position_id } = data

    // Видаляємо зв’язок
    await prisma.userProjectPosition.delete({
      where: {
        user_id_project_id_position_id: {
          user_id,
          project_id,
          position_id
        }
      }
    })

    //  ЗМЕНШЕННЯ positionCurrent на 1 (але не нижче 0)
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
