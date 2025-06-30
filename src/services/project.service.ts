// Логіка для роботи з проектами
import prisma from '../config/prismaClient'
import { GetProjectsParams } from '../types/dto/GetProjectsParamsDto'
import {
  ProjectId,
  StakeholderShort,
  User,
  Position
} from '../types/dto/ProjectIdDto'
import ProjectLinkService from '../services/projectLink.service'
import ApiError from '../utils/ApiError'
import { CreateProjectDto } from '../types/dto/CreateProjectDto'

class ProjectService {
  private projectLinkService = new ProjectLinkService()

  async createProject(project: CreateProjectDto) {
    try {
      const newProject = await prisma.project.create({
        data: {
          name: project.name,
          photo: project.photo,
          shortDescription: project.shortDescription,
          description: project.description,
          goals: project.goals,
          projectStartDate: project.projectStartDate || new Date(),
          deadline: project.deadline,
          projectStatus: project.projectStatus as any,
          sectorId: project.sectorId,
          stakeholders: project.stakeholderIds?.length
            ? {
                create: project.stakeholderIds.map((id) => ({
                  stakeholder: { connect: { id } }
                }))
              }
            : undefined
        }
      })

      return newProject
    } catch (error) {
      console.error('Помилка створення проєкту:', error)
      throw new ApiError(400, 'Не вдалося створити проєкт')
    }
  }

  async updateProject(id: number, project: Partial<CreateProjectDto>) {
    try {
      const updatedProject = await prisma.project.update({
        where: { id },
        data: {
          ...(project.name !== undefined && { name: project.name }),
          ...(project.photo !== undefined && { photo: project.photo }),
          ...(project.shortDescription !== undefined && {
            shortDescription: project.shortDescription
          }),
          ...(project.description !== undefined && {
            description: project.description
          }),
          ...(project.goals !== undefined && { goals: project.goals }),
          ...(project.projectStartDate !== undefined && {
            projectStartDate: project.projectStartDate
          }),
          ...(project.deadline !== undefined && { deadline: project.deadline }),
          ...(project.projectStatus !== undefined && {
            projectStatus: project.projectStatus as any
          }),
          ...(project.sectorId !== undefined && { sectorId: project.sectorId }),
          // Оновлення стейкхолдерів
          ...(project.stakeholderIds !== undefined
            ? {
                stakeholders: {
                  deleteMany: {}, // видаляємо старі зв’язки
                  create: project.stakeholderIds.map((stakeholderId) => ({
                    stakeholderId
                  }))
                }
              }
            : {})
        }
      })

      return updatedProject
    } catch (error) {
      console.error('Помилка оновлення проєкту:', error)
      throw new ApiError(400, 'Не вдалося оновити проєкт')
    }
  }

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
              positions: {
                some: {
                  position: {
                    OR: [
                      {
                        name: { in: role }
                      },
                      {
                        category: {
                          name: { in: role }
                        }
                      }
                    ]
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

      const formattedProjects = projects.map((project: any) => {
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

        const participants = project.userProjects.map((up: any) => ({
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
      console.error('DB query error:', error)
      throw new Error('Помилка отримання відфільтрованих проєктів!')
    }
  }

  async getProjectById(id: number): Promise<Partial<ProjectId>> {
    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        sector: true,
        stakeholders: {
          include: { stakeholder: true }
        },
        userProjects: {
          include: { user: true }
        },
        positions: {
          include: {
            position: {
              include: {
                skills: true
              }
            }
          }
        }
      }
    })

    if (!project) {
      throw new Error('Проєкт не знайдено.')
    }

    const stakeholders: StakeholderShort[] = project.stakeholders.map(
      (s: any) => ({
        id: s.stakeholder.id,
        firstName: s.stakeholder.firstName,
        lastName: s.stakeholder.lastName
      })
    )
    const positions: Position[] = project.positions.map((p: any) => ({
      id: p.position.id,
      name: p.position.name,
      category: p.position.category,
      countRole: {
        current: p.position.positionCurrent,
        total: p.position.positionTotal
      },
      skills: p.position.skills
    }))

    const users: User[] = project.userProjects.map((us: any) => ({
      id: us.user.id,
      firstName: us.user.firstName,
      lastName: us.user.lastName
    }))

    return {
      id: project.id,
      name: project.name,
      photo: project.photo,
      shortDescription: project.shortDescription,
      description: project.description,
      goals: project.goals,
      projectStartDate: project.projectStartDate,
      deadline: project.deadline,
      projectStatus: project.projectStatus,
      sector: {
        id: project.sector.id,
        name: project.sector.name
      },
      user: users,
      links: await this.projectLinkService.getLinks(project.id),
      stakeholders: stakeholders,
      positions: positions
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
