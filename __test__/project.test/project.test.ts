import request from 'supertest'
import express from 'express'
import ProjectController from '../../src/controllers/project.controller'
import ProjectService from '../../src/services/project.service'

const mockProjectService = {
  getProjects: jest.fn(),
  deleteProjectById: jest.fn()
} as unknown as ProjectService

const app = express()
app.use(express.json())

const controller = new ProjectController(mockProjectService)

app.get('/projects', controller.getProjects.bind(controller))
app.delete('/projects/:id', controller.deleteProject.bind(controller))

describe('ProjectController', () => {
  describe('GET /projects', () => {
    it('повертає список проєктів', async () => {
      const mockProjects = [
        { id: 1, name: 'Project A' },
        { id: 2, name: 'Project B' }
      ]

      mockProjectService.getProjects = jest.fn().mockResolvedValue(mockProjects)

      const res = await request(app).get(
        '/projects?page=1&per_page=2&sort_date=asc&filter_status=active&filter_role=manager'
      )

      expect(res.status).toBe(200)
      expect(res.body.projects).toEqual(mockProjects)
      expect(mockProjectService.getProjects).toHaveBeenCalledWith({
        filters: { status: ['active'], role: 'manager' },
        skip: 0,
        limit: 2,
        sortDate: 'asc'
      })
    })
  })

  describe('DELETE /projects/:id', () => {
    it('видаляє проєкт за id', async () => {
      const deletedProject = { id: 1, name: 'Project A' }

      mockProjectService.deleteProjectById = jest
        .fn()
        .mockResolvedValue(deletedProject)

      const res = await request(app).delete('/projects/1')

      expect(res.status).toBe(200)
      expect(res.body.message).toBe('Проєкт успішно видалено')
      expect(res.body.project).toEqual(deletedProject)
      expect(mockProjectService.deleteProjectById).toHaveBeenCalledWith(1)
    })

    it('повертає помилку якщо проєкт не знайдено', async () => {
      mockProjectService.deleteProjectById = jest
        .fn()
        .mockRejectedValue(new Error('Проєкт не знайдено!'))

      const res = await request(app).delete('/projects/999')

      expect(res.status).toBe(500)
    })
  })
})
