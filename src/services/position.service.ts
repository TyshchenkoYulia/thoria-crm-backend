import prisma from '../config/prismaClient'

class PositionService {
  async getAllPositions() {
    const positions = await prisma.position.findMany({
      include: {
        category: true,
        skills: {
          include: {
            skill: true
          }
        }
      }
    })

    return positions.map((position) => ({
      ...position,
      skills: position.skills.map((skill) => skill.skill)
    }))
  }

  async getPositionById(id: number) {
    const position = await prisma.position.findUnique({
      where: { id },
      include: {
        category: true,
        skills: {
          include: {
            skill: true
          }
        }
      }
    })

    if (!position) {
      throw new Error('Position not found')
    }

    return {
      ...position,
      skills: position.skills.map((skill) => skill.skill)
    }
  }

  async createPositionWithSkills(positionData: {
    name: string
    positionTotal: number
    positionCurrent: number
    categoryId?: number | null
    skills?: number[]
  }) {
    const createdPosition = await prisma.position.create({
      data: {
        name: positionData.name,
        positionTotal: positionData.positionTotal,
        positionCurrent: positionData.positionCurrent,
        categoryId: positionData.categoryId
      }
    })

    if (positionData.skills && positionData.skills.length > 0) {
      await prisma.positionSkill.createMany({
        data: positionData.skills.map((skillId) => ({
          position_id: createdPosition.id,
          skill_id: skillId
        }))
      })
    }

    return await prisma.position.findUnique({
      where: { id: createdPosition.id },
      include: {
        skills: {
          include: { skill: true }
        }
      }
    })
  }

  async updatePosition(
    id: number,
    data: {
      name?: string
      positionTotal?: number
      positionCurrent?: number
      categoryId?: number | null
      skills?: number[]
    }
  ) {
    const updatedPosition = await prisma.position.update({
      where: { id },
      data: {
        name: data.name,
        positionTotal: data.positionTotal,
        positionCurrent: data.positionCurrent,
        categoryId: data.categoryId
      }
    })

    if (data.skills) {
      await prisma.positionSkill.deleteMany({
        where: { position_id: id }
      })

      if (data.skills.length > 0) {
        await prisma.positionSkill.createMany({
          data: data.skills.map((skillId) => ({
            position_id: id,
            skill_id: skillId
          }))
        })
      }
    }

    return await prisma.position.findUnique({
      where: { id },
      include: {
        category: true,
        skills: {
          include: { skill: true }
        }
      }
    })
  }

  async deletePosition(id: number) {
    return await prisma.position.delete({
      where: { id }
    })
  }
  async deletePositions(ids: number[]) {
    return await prisma.position.deleteMany({
      where: {
        id: { in: ids }
      }
    })
  }
}

export default PositionService
