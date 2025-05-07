import { Request, Response, NextFunction } from 'express'
import ProjectController from '../../src/controllers/project.controller'
import ProjectService from '../../src/services/project.service'

const mockService = {
  getProjects: jest.fn(),
  deleteProjectById: jest.fn()
} as unknown as ProjectService

const controller = new ProjectController(mockService)

describe('ProjectController', () => {
  let req: Partial<Request>
  let res: Partial<Response>
  let next: NextFunction

  beforeEach(() => {
    req = {}
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    }
    next = jest.fn()
  })

  describe('getProjects', () => {
    it('повертає список проєктів', async () => {
      const mockProjects = [{ id: 1, name: 'Test Project' }]
      mockService.getProjects = jest.fn().mockResolvedValue(mockProjects)

      req.query = {
        page: '1',
        per_page: '12',
        sort_date: 'asc',
        filter_status: 'active',
        filter_role: 'admin'
      }

      await controller.getProjects(req as Request, res as Response, next)

      expect(mockService.getProjects).toHaveBeenCalledWith({
        filters: { status: ['active'], role: 'admin' },
        skip: 0,
        limit: 12,
        sortDate: 'asc'
      })

      expect(res.status).toHaveBeenCalledWith(200)
      expect(res.json).toHaveBeenCalledWith({ projects: mockProjects })
    })

    it('обробляє помилки сервісу', async () => {
      const error = new Error('Service Error')
      mockService.getProjects = jest.fn().mockRejectedValue(error)

      req.query = {}

      await controller.getProjects(req as Request, res as Response, next)

      expect(next).toHaveBeenCalledWith(error)
    })
  })

  describe('deleteProject', () => {
    it('успішно видаляє проєкт', async () => {
      const mockProject = { id: 1, name: 'Test' }
      mockService.deleteProjectById = jest.fn().mockResolvedValue(mockProject)

      req.params = { id: '1' }

      await controller.deleteProject(req as Request, res as Response, next)

      expect(mockService.deleteProjectById).toHaveBeenCalledWith(1)
      expect(res.status).toHaveBeenCalledWith(200)
      expect(res.json).toHaveBeenCalledWith({
        message: 'Проєкт успішно видалено',
        project: mockProject
      })
    })

    it('обробляє помилки видалення', async () => {
      const error = new Error('Delete error')
      mockService.deleteProjectById = jest.fn().mockRejectedValue(error)

      req.params = { id: '2' }

      await controller.deleteProject(req as Request, res as Response, next)

      expect(next).toHaveBeenCalledWith(error)
    })
  })
})
