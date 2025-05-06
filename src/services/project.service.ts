// Логіка для роботи з проектами
import prisma from '../config/prismaClient'
import { GetProjectsParams } from '../types/dots/GetProjectsParamsDto'

class ProjectService {
  async getProjects({
    filters,
    skip = 0,
    limit = 12,
    sortDate = 'desc'
  }: GetProjectsParams) {
    try {
      const { status = [], role = null } = filters

      const whereClause: any = {}

      if (status.length > 0) {
        whereClause.projectStatus = { in: status }
      }

      if (role && role !== 'any') {
        whereClause.users = {
          some: {
            role: role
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
      throw new Error('Помилка отримання відфільтрованих проектів!')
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
      throw new Error('Помилка видалення проєкту!')
    }
  }
}

export default ProjectService
