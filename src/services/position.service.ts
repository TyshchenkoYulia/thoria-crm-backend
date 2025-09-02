import prisma from '../config/prismaClient'
import { ProjectPositionDto } from '../types/dto/request/ProjectRequestDto'

export default class PositionService {
  // Отримати всі позиції для проєкту
  async getAllPositions(projectId: number): Promise<ProjectPositionDto[]> {
    const positions = await prisma.projectPosition.findMany({
      where: { projectId },
      include: {
        position: {
          include: { category: true }
        },
        skills: {
          include: { skill: true }
        }
      }
    })

    return positions.map((p) => ({
      id: p.positionId,
      name: p.position.name,
      category: p.position.category!,
      countPosition: {
        current: p.positionCurrent,
        total: p.positionTotal
      },
      skills: p.skills.map((s) => s.skill)
    }))
  }

  // Отримати одну позицію
  async getPositionById(projectId: number, positionId: number) {
    const position = await prisma.projectPosition.findUnique({
      where: {
        projectId_positionId: {
          projectId,
          positionId
        }
      },
      include: {
        skills: {
          include: { skill: true }
        }
      }
    })

    if (!position) {
      throw new Error('Position not found')
    }

    return {
      ...position,
      skills: position.skills.map((s) => s.skill)
    }
  }

  // Створити або оновити projectPosition
  async createProjectPositionWithSkills(data: {
    projectId: number
    positionId: number
    positionTotal: number
    positionCurrent: number
    skills?: number[]
  }) {
    const { projectId, positionId, positionTotal, positionCurrent, skills } =
      data

    const existing = await prisma.projectPosition.findUnique({
      where: {
        projectId_positionId: {
          projectId,
          positionId
        }
      }
    })

    if (existing) {
      // ❗ Перевірка: чи досягнуто максимального ліміту позицій
      if (existing.positionCurrent >= existing.positionTotal) {
        throw new Error(
          'Досягнуто максимальної кількості позицій для цієї ролі'
        )
      }

      // Оновлення positionTotal
      await prisma.projectPosition.update({
        where: {
          projectId_positionId: {
            projectId,
            positionId
          }
        },
        data: {
          positionTotal: existing.positionTotal + 1
        }
      })

      // Видалення старих skills
      await prisma.projectPositionSkill.deleteMany({
        where: {
          projectId,
          positionId
        }
      })

      // Додавання нових skills
      if (skills?.length) {
        await prisma.projectPositionSkill.createMany({
          data: skills.map((skillId) => ({
            projectId,
            positionId,
            skillId
          })),
          skipDuplicates: true
        })
      }
    } else {
      // Створення нового projectPosition
      await prisma.projectPosition.create({
        data: {
          projectId,
          positionId,
          positionTotal,
          positionCurrent
        }
      })

      // Додавання skills
      if (skills?.length) {
        await prisma.projectPositionSkill.createMany({
          data: skills.map((skillId) => ({
            projectId,
            positionId,
            skillId
          }))
        })
      }
    }

    return await prisma.projectPosition.findUnique({
      where: {
        projectId_positionId: {
          projectId,
          positionId
        }
      },
      include: {
        position: {
          include: { category: true }
        },
        skills: {
          include: { skill: true }
        }
      }
    })
  }
  // Оновити позицію
  async updatePosition(data: {
    projectId: number
    positionId: number
    positionTotal?: number
    positionCurrent?: number
    skills?: number[]
  }) {
    const updateData: Record<string, number | undefined> = {}
    if (data.positionTotal !== undefined)
      updateData.positionTotal = data.positionTotal
    if (data.positionCurrent !== undefined)
      updateData.positionCurrent = data.positionCurrent

    await prisma.projectPosition.update({
      where: {
        projectId_positionId: {
          projectId: data.projectId,
          positionId: data.positionId
        }
      },
      data: updateData
    })

    await prisma.projectPositionSkill.deleteMany({
      where: {
        projectId: data.projectId,
        positionId: data.positionId
      }
    })

    if (data.skills?.length) {
      await prisma.projectPositionSkill.createMany({
        data: data.skills.map((skillId) => ({
          projectId: data.projectId,
          positionId: data.positionId,
          skillId
        }))
      })
    }

    return await prisma.projectPosition.findUnique({
      where: {
        projectId_positionId: {
          projectId: data.projectId,
          positionId: data.positionId
        }
      },
      include: {
        position: { include: { category: true } },
        skills: { include: { skill: true } }
      }
    })
  }

  // Видалити одну позицію (або зменшити positionCurrent)
  async deletePosition(projectId: number, positionId: number) {
    const existing = await prisma.projectPosition.findUnique({
      where: {
        projectId_positionId: {
          projectId,
          positionId
        }
      }
    })

    if (!existing) {
      throw new Error('Позицію не знайдено в проєкті')
    }

    await prisma.projectPositionSkill.deleteMany({
      where: { projectId, positionId }
    })

    if (existing.positionTotal > 1) {
      return await prisma.projectPosition.update({
        where: {
          projectId_positionId: {
            projectId,
            positionId
          }
        },
        data: {
          positionTotal: existing.positionTotal - 1
        }
      })
    } else {
      return await prisma.projectPosition.delete({
        where: {
          projectId_positionId: {
            projectId,
            positionId
          }
        }
      })
    }
  }

  // Масове видалення позицій
  async deletePositions(projectId: number, positionIds: number[]) {
    await prisma.projectPositionSkill.deleteMany({
      where: {
        projectId,
        positionId: { in: positionIds }
      }
    })

    return await prisma.projectPosition.deleteMany({
      where: {
        projectId,
        positionId: { in: positionIds }
      }
    })
  }
}
