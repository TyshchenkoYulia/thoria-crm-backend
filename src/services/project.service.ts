// Логіка для роботи з проектами
import { Prisma } from '@prisma/client'
import prisma from '../config/prismaClient'
import { GetProjectsParams } from '../types/dto/GetProjectsParamsDto'
import ApiError from '../utils/ApiError'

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
            sector: true,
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
        let contactLink = ''

        // for (const linkJson of project.links) {
        //   try {
        //     const linkObj = JSON.parse(linkJson)
        //     if (linkObj.type === 'contacts' && linkObj.url) {
        //       contactLink = linkObj.url
        //       break // Знайшли перший, виходимо з циклу
        //     }
        //   } catch {
        //     // throw new Error('Не знайдено лінк')
        //     // Якщо JSON парсинг не вдався — ігноруємо цей елемент

        //     continue
        //     // Якщо це не JSON — пропускаємо
        //   }
        // }

        const participants = project.userProjects.map((up) => ({
          userId: up.user.id,
          userPhoto: up.user.userPhoto,
          userFirstName: up.user.firstName,
          userLastName: up.user.lastName
        }))

        const typedProject = project as typeof project & {
          projectStatus: string
        }

        return {
          id: typedProject.id,
          projectStatus: typedProject.projectStatus,
          sector: typedProject.sector?.name || '',
          dateStart: typedProject.projectStartDate.toISOString(),
          dateEnd: typedProject.deadline?.toISOString() || '',
          photo: typedProject.photo || '',
          name: typedProject.name,
          shortDescription: typedProject.shortDescription || '',
          contactLink,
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
        throw new ApiError(404, 'Проєкт не знайдено!')
      }

      return await prisma.project.delete({ where: { id } })
    } catch (error: any) {
      console.error(error)

      // Якщо це PrismaClientKnownRequestError з кодом P2003 — пов’язаний FK
      if (error.code === 'P2003') {
        throw new ApiError(
          400,
          "Неможливо видалити проєкт — є пов'язані записи"
        )
      }

      if (error instanceof ApiError) {
        throw error
      }

      throw new ApiError(400, 'Помилка видалення проєкту!')
    }
  }
}

export default ProjectService
