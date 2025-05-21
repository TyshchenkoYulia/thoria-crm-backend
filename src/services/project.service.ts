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

      if (q) {
        whereClause.name = {
          contains: q,
          mode: 'insensitive'
        }
      }

      if (status.length && !status.includes('any')) {
        whereClause.projectStatus = {
          in: status as any[] // ProjectStatus[]
        }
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

      const skip = (page - 1) * per_page

      const [projects, total] = await Promise.all([
        prisma.project.findMany({
          where: whereClause,
          orderBy: {
            projectStartDate: sortDate
          },
          skip,
          take: per_page,
          include: {
            sector: true
          }
        }),
        prisma.project.count({ where: whereClause })
      ])

      const totalPages = Math.ceil(total / per_page)

      return {
        data: projects,
        pagination: {
          page,
          totalPages,
          prev: page > 1 ? page - 1 : null,
          next: page < totalPages ? page + 1 : null
        }
      }
    } catch (error) {
      console.error(error)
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
