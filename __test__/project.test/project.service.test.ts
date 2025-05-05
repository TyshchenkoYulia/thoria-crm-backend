import ProjectService from '../../src/services/project.service'
import prisma from '../../src/config/prismaClient'

jest.mock('../../src/config/prismaClient', () => ({
  project: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    delete: jest.fn()
  }
}))

describe('ProjectService', () => {
  const service = new ProjectService()

  describe('getProjects', () => {
    it('повертає проєкти з правильними фільтрами', async () => {
      const mockProjects = [{ id: 1, name: 'Test Project' }]
      ;(prisma.project.findMany as jest.Mock).mockResolvedValue(mockProjects)

      const result = await service.getProjects({
        filters: { status: ['active'], role: 'admin' },
        skip: 0,
        limit: 10,
        sortDate: 'asc'
      })

      expect(prisma.project.findMany).toHaveBeenCalledWith({
        where: {
          projectStatus: { in: ['active'] },
          users: { some: { role: 'admin' } }
        },
        orderBy: { projectStartDate: 'asc' },
        skip: 0,
        take: 10
      })

      expect(result).toEqual(mockProjects)
    })

    it('кидає помилку при збої запиту', async () => {
      ;(prisma.project.findMany as jest.Mock).mockRejectedValue(
        new Error('DB error')
      )

      await expect(
        service.getProjects({
          filters: { status: [], role: null },
          skip: 0,
          limit: 12,
          sortDate: 'desc'
        })
      ).rejects.toThrow('Помилка отримання відфільтрованих проектів!')
    })
  })

  describe('deleteProjectById', () => {
    it('успішно видаляє проєкт', async () => {
      const projectId = 1
      const mockProject = { id: projectId }

      ;(prisma.project.findUnique as jest.Mock).mockResolvedValue(mockProject)
      ;(prisma.project.delete as jest.Mock).mockResolvedValue(mockProject)

      const result = await service.deleteProjectById(projectId)

      expect(prisma.project.findUnique).toHaveBeenCalledWith({
        where: { id: projectId }
      })
      expect(prisma.project.delete).toHaveBeenCalledWith({
        where: { id: projectId }
      })
      expect(result).toEqual(mockProject)
    })

    it('викидає помилку, якщо проєкт не знайдено', async () => {
      ;(prisma.project.findUnique as jest.Mock).mockResolvedValue(null)

      await expect(service.deleteProjectById(999)).rejects.toThrow(
        'Помилка видалення проєкту!'
      )
    })

    it('викидає загальну помилку при збої', async () => {
      ;(prisma.project.findUnique as jest.Mock).mockRejectedValue(
        new Error('DB error')
      )

      await expect(service.deleteProjectById(1)).rejects.toThrow(
        'Помилка видалення проєкту!'
      )
    })
  })
})
