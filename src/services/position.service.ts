import prisma from '../config/prismaClient'
import {
  CreateProjectPositionDto,
  DeleteAllPositionsDto,
  DeleteProjectPositionDto,
  GetPositionByIdDto,
  GetPositionsDto,
  UpdateProjectPositionDto
} from '../types/dto/request/PositionRequestDto'
import {
  DeleteAllPositionsResponseDto,
  DeletedProjectPositionDto,
  PositionWithSkillsResponseDto,
  ProjectPositionDataResponseDto,
  ProjectPositionDto,
  UpdatedProjectPositionDto
} from '../types/dto/response/PositionResponseDto'

export default class PositionService {
  // Отримати всі позиції для проєкту
  async getAllPositions(data: GetPositionsDto): Promise<ProjectPositionDto[]> {
    const positions = await prisma.projectPosition.findMany({
      where: { projectId: data.projectId },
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
  async getPositionById(
    data: GetPositionByIdDto
  ): Promise<PositionWithSkillsResponseDto> {
    const { projectId, positionId } = data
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
  async createProjectPositionWithSkills(
    data: CreateProjectPositionDto
  ): Promise<ProjectPositionDataResponseDto> {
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

    const created = await prisma.projectPosition.findUnique({
      where: { projectId_positionId: { projectId, positionId } },
      include: {
        position: { include: { category: true } },
        skills: { include: { skill: true } }
      }
    })

    return {
      projectId: created!.projectId,
      positionId: created!.positionId,
      positionTotal: created!.positionTotal,
      positionCurrent: created!.positionCurrent,
      position: {
        id: created!.position.id,
        name: created!.position.name,
        category: {
          id: created!.position.category!.id,
          name: created!.position.category!.name
        }
      },
      skills: created!.skills.map((s) => ({
        id: s.skill.id,
        name: s.skill.name
      }))
    }
  }

  // Оновити позицію
  async updatePosition(
    data: UpdateProjectPositionDto
  ): Promise<UpdatedProjectPositionDto> {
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

    const updated = await prisma.projectPosition.findUnique({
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

    return {
      projectId: updated!.projectId,
      positionId: updated!.positionId,
      positionTotal: updated!.positionTotal,
      positionCurrent: updated!.positionCurrent,
      position: {
        id: updated!.position.id,
        name: updated!.position.name,
        category: {
          id: updated!.position.category!.id,
          name: updated!.position.category!.name
        }
      },
      skills: updated!.skills.map((s) => ({
        id: s.skill.id,
        name: s.skill.name
      }))
    }
  }

  // Видалити одну позицію (або зменшити positionCurrent)
  async deletePosition(
    data: DeleteProjectPositionDto
  ): Promise<DeletedProjectPositionDto | null> {
    const { projectId, positionId } = data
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
  async deletePositions(
    data: DeleteAllPositionsDto
  ): Promise<DeleteAllPositionsResponseDto> {
    const { projectId, positionIds } = data
    if (positionIds.length === 0) {
      return {
        success: false,
        message: 'Немає позицій для видалення',
        count: 0
      }
    }

    // Видаляємо пов’язані скіли
    await prisma.projectPositionSkill.deleteMany({
      where: { projectId, positionId: { in: positionIds } }
    })

    // Видаляємо самі позиції
    const result = await prisma.projectPosition.deleteMany({
      where: { projectId, positionId: { in: positionIds } }
    })

    return {
      success: true,
      message: `${result.count} позицій успішно видалено!`,
      count: result.count
    }
  }
}
