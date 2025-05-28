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
          in: status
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
            projectStatus: true,
            sector: true,
            // projectLinks: true,
            userProjects: {
              include: {
                user: {
                  select: {
                    id: true,
                    userPhoto: true,
                    firstName: true,
                    lastName: true
                  }
                }
              }
            }
          }
        }),
        prisma.project.count({ where: whereClause })
      ])

      const formattedProjects = projects.map((project) => {
        // const contactLink =
        //   project.projectLinks.find((link) => link.type === 'contacts')?.url ||
        // ;('')

        const participants = project.userProjects.map((up) => ({
          userId: up.user.id.toString(),
          userPhoto: up.user.userPhoto,
          userFirstName: up.user.firstName,
          userLastName: up.user.lastName
        }))

        return {
          id: project.id.toString(),
          projectStatus: project.projectStatus?.name || '',
          sector: project.sector?.name || '',
          dateStart: project.projectStartDate.toISOString(),
          dateEnd: project.deadline?.toISOString() || '',
          photo: project.photo || '',
          name: project.name,
          shortDescription: project.shortDescription || '',
          // contactLink,
          participants
        }
      })

      const totalPages = Math.ceil(total / per_page)

      return {
        page: page.toString(),
        pageNumbers: totalPages.toString(),
        projects: formattedProjects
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
      console.error(error)
      throw new Error('Помилка видалення проєкту!')
    }
  }
}

export default ProjectService
