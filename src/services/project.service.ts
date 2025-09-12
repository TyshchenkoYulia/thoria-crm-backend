// Логіка для роботи з проектами
import prisma from '../config/prismaClient'
import ProjectLinkService from '../services/projectLink.service'
import PositionService from '../services/position.service'
import UserProjectService from '../services/userProject.service'
import ApiError from '../utils/ApiError'
import {
  CreateProjectDto,
  GetProjectsParamsDto,
  ProjectId,
  StakeholderShort
} from '../types/dto/request/ProjectRequestDto'
import {
  DeleteProjectResponseDto,
  ProjectIdResponseDto,
  ProjectLinkDto,
  ProjectResponseDto,
  ProjectsListResponseDto,
  StakeholderDto,
  UserShortDto
} from '../types/dto/response/ProjectResponseDto'

class ProjectService {
  private projectLinkService = new ProjectLinkService()
  private positionService = new PositionService()
  private usersProjectService = new UserProjectService()

  async createProject(project: CreateProjectDto): Promise<ProjectResponseDto> {
    try {
      const newProject = await prisma.project.create({
        data: {
          name: project.name,
          photo: project.photo || null,
          shortDescription: project.shortDescription || null,
          description: project.description || null,
          goals: project.goals,
          projectStartDate: project.projectStartDate || new Date(),
          deadline: project.deadline,
          projectStatus: project.projectStatus,
          sectorId: project.sectorId,
          stakeholders: project.stakeholderIds?.length
            ? {
                create: project.stakeholderIds.map((id) => ({
                  stakeholder: { connect: { id } }
                }))
              }
            : undefined,
          links: project.links?.length
            ? {
                create: project.links.map((link) => ({
                  url: link.url,
                  name: link.name,
                  isMain: link.isMain || false,
                  comment: link.comment || null
                }))
              }
            : undefined
        },
        include: {
          sector: true,
          stakeholders: {
            include: {
              stakeholder: {
                select: { id: true, firstName: true, lastName: true }
              }
            }
          },
          links: true
        }
      })

      return {
        id: newProject.id,
        projectStatus: newProject.projectStatus,
        sector: newProject.sector?.name || '',
        dateStart: newProject.projectStartDate.toISOString(),
        dateEnd: newProject.deadline?.toISOString() || '',
        photo: newProject.photo || '',
        name: newProject.name,
        shortDescription: newProject.shortDescription || '',
        contactLink: '',
        participants: [],
        stakeholders: newProject.stakeholders.map((s) => ({
          id: s.stakeholder.id,
          firstName: s.stakeholder.firstName,
          lastName: s.stakeholder.lastName
        })),
        links: newProject.links.map((l) => ({
          id: l.id,
          url: l.url,
          name: l.name
        }))
      }
    } catch (error) {
      console.error('Помилка створення проєкту:', error)
      throw new ApiError(400, 'Не вдалося створити проєкт')
    }
  }

  async updateProject(
    id: number,
    project: Partial<CreateProjectDto>
  ): Promise<ProjectResponseDto> {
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
          ...(project.stakeholderIds !== undefined
            ? {
                stakeholders: {
                  deleteMany: {}, // видаляємо старі зв’язки
                  create: project.stakeholderIds.map((stakeholderId) => ({
                    stakeholderId
                  }))
                }
              }
            : {}),
          ...(project.links !== undefined
            ? {
                links: {
                  deleteMany: {}, // видаляємо всі попередні
                  create: project.links.map((link) => ({
                    url: link.url,
                    name: link.name,
                    isMain: link.isMain || false,
                    comment: link.comment || null
                  }))
                }
              }
            : {})
        },
        include: {
          sector: true,
          stakeholders: {
            include: {
              stakeholder: {
                select: { id: true, firstName: true, lastName: true }
              }
            }
          },
          links: true
        }
      })

      return {
        id: updatedProject.id,
        projectStatus: updatedProject.projectStatus,
        sector: updatedProject.sector?.name || '',
        dateStart: updatedProject.projectStartDate.toISOString(),
        dateEnd: updatedProject.deadline?.toISOString() || '',
        photo: updatedProject.photo || '',
        name: updatedProject.name,
        shortDescription: updatedProject.shortDescription || '',
        contactLink: '',
        participants: [],
        stakeholders: updatedProject.stakeholders.map((s) => ({
          id: s.stakeholder.id,
          firstName: s.stakeholder.firstName,
          lastName: s.stakeholder.lastName
        })),
        links: updatedProject.links.map((l) => ({
          id: l.id,
          url: l.url,
          name: l.name
        }))
      }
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
  }: GetProjectsParamsDto): Promise<ProjectsListResponseDto> {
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
          orderBy: { projectStartDate: sortDate },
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
            },
            stakeholders: {
              include: {
                stakeholder: {
                  select: {
                    id: true,
                    firstName: true,
                    lastName: true
                  }
                }
              }
            },
            links: true
          }
        }),
        prisma.project.count({ where: whereClause })
      ])

      const formattedProjects: ProjectResponseDto[] = projects.map(
        (project) => {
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

          const participants: UserShortDto[] = project.userProjects.map(
            (up) => ({
              userId: up.user.id,
              userPhoto: up.user.userPhoto,
              userFirstName: up.user.firstName,
              userLastName: up.user.lastName
            })
          )

          const stakeholders: StakeholderDto[] = project.stakeholders.map(
            (s) => ({
              id: s.stakeholder.id,
              firstName: s.stakeholder.firstName,
              lastName: s.stakeholder.lastName
            })
          )

          const links: ProjectLinkDto[] = project.links.map((l) => ({
            id: l.id,
            url: l.url,
            name: l.name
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
            participants,
            stakeholders,
            links
          }
        }
      )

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

  async getProjectById(id: number): Promise<ProjectIdResponseDto> {
    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        sector: true,
        stakeholders: { include: { stakeholder: true } }
      }
    })

    if (!project) {
      throw new Error('Проєкт не знайдено.')
    }

    const stakeholders: StakeholderShort[] = project.stakeholders.map((s) => ({
      id: s.stakeholder.id,
      firstName: s.stakeholder.firstName,
      lastName: s.stakeholder.lastName
    }))

    return {
      id: project.id,
      name: project.name,
      photo: project.photo,
      description: project.description,
      goals: project.goals ?? [],
      projectStartDate: project.projectStartDate,
      deadline: project.deadline,
      projectStatus: project.projectStatus,
      sector: project.sector,
      stakeholders,
      users: await this.usersProjectService.getUsersByProject({
        projectId: project.id
      }),
      links: await this.projectLinkService.getLinks({ projectId: project.id }),
      positions: await this.positionService.getAllPositions({
        projectId: project.id
      })
    }
  }

  async deleteProjectById(id: number): Promise<DeleteProjectResponseDto> {
    try {
      const existingProject = await prisma.project.findUnique({ where: { id } })

      if (!existingProject) {
        throw new ApiError(404, 'Проєкт не знайдено!')
      }

      await prisma.project.delete({ where: { id } })

      return {
        id,
        message: 'Проєкт успішно видалено!'
      }
    } catch (error: any) {
      console.error(error)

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
