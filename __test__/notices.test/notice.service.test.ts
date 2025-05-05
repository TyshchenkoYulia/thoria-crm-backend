import { NoticeService } from '../../src/services/notice.service'
import prisma from '../../src/config/prismaClient'

jest.mock('../../src/config/prismaClient', () => ({
  skill: {
    findMany: jest.fn()
  },
  roleRegister: {
    findMany: jest.fn()
  },
  position: {
    findMany: jest.fn()
  },
  sector: {
    findMany: jest.fn()
  }
}))

describe('NoticeService', () => {
  afterEach(() => {
    jest.clearAllMocks()
  })

  describe('skills', () => {
    it('повертає список навичок', async () => {
      const mockSkills = [{ id: 1, name: 'JavaScript' }]
      ;(prisma.skill.findMany as jest.Mock).mockResolvedValue(mockSkills)

      const result = await NoticeService.skills()

      expect(result).toEqual(mockSkills)
      expect(prisma.skill.findMany).toHaveBeenCalledTimes(1)
    })

    it('повертає пустий масив, якщо немає навичок', async () => {
      ;(prisma.skill.findMany as jest.Mock).mockResolvedValue([])

      const result = await NoticeService.skills()

      expect(result).toEqual([])
      expect(prisma.skill.findMany).toHaveBeenCalledTimes(1)
    })

    it('кидає помилку, якщо prisma падає', async () => {
      ;(prisma.skill.findMany as jest.Mock).mockRejectedValue(
        new Error('DB error')
      )

      await expect(NoticeService.skills()).rejects.toThrow('DB error')
      expect(prisma.skill.findMany).toHaveBeenCalledTimes(1)
    })
  })
})
