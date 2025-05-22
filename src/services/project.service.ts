// Логіка для роботи з проектами

import prisma from '../config/prismaClient'
import { GetProjectsParams } from '../types/dto/GetProjectsParamsDto'

class ProjectService {
  async getProjects({
    filters,
    q,
    page,
    per_page,
    sortDate = 'desc'
  }: GetProjectsParams) {
    try {
      const { status = ['any'], role = ['any'] } = filters

      const whereClause: any = {}

      if (status.length > 0) {
        whereClause.projectStatus = { in: status }
      }

      if (role.length && !role.includes('any')) {
        whereClause.userProjects = {
          some: {
            user: {
              userPositions: {
                some: {
                  position: {
                    name: { in: role }
                  }
                }
              }
            }
          }
        }
      }

      const projects = await prisma.project.findMany({
        where: whereClause,
        orderBy: {
          projectStartDate: sortDate
        },
        skip,
        take: limit
      })

      return projects
    } catch (error) {
      throw new Error('Помилка отримання відфільтрованих проєктів!')
    }
  }

  async deleteProjectById(id: number) {
    try {
      const existingProject = await prisma.project.findUnique({ where: { id } })

      if (!existingProject) {
        throw new Error('Проєкт не знайдено!')
      }

      return await prisma.project.delete({ where: { id } })
    } catch (error) {
      console.error(error)
      throw new Error('Помилка видалення проєкту!')
    }
  }
}

export default ProjectService
