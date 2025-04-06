// Логіка для роботи з проектами
import prisma from '../config/prismaClient'
import { Filters } from '../types/dto/FilterProjectDto'

class ProjectService {
  async getAllProjects(skip: number, limit: number) {
    try {
      const projects = await prisma.project.findMany({
        orderBy: {
          projectStartDate: 'desc'
        },
        skip,
        take: limit
      })

      return projects
    } catch (error) {
      throw new Error('Error fetching all projects')
    }
  }

  async filterProjects(filters: Filters, skip: number, limit: number) {
    try {
      const { projectStartDate, sortDirection = 'desc' } = filters

      const whereClause = projectStartDate
        ? {
            projectStartDate: {
              gte: new Date(projectStartDate.start),
              lte: new Date(projectStartDate.end)
            }
          }
        : {}

      const projects = await prisma.project.findMany({
        where: whereClause,
        orderBy: {
          projectStartDate: sortDirection //  від нових до старих за замовчуванням
        },
        skip,
        take: limit
      })

      return projects
    } catch (error) {
      throw new Error('Error fetching filtered projects')
    }
  }

  async deleteProjectById(id: number) {
    try {
      const existingProject = await prisma.project.findUnique({ where: { id } })

      if (!existingProject) {
        throw new Error('Проєкт не знайдено')
      }

      return await prisma.project.delete({ where: { id } })
    } catch (error) {
      throw new Error('Error delete project')
    }
  }
}

export default ProjectService
