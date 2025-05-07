import request from 'supertest'
import express from 'express'
import { NoticeService } from '../../src/services/notice.service'
import noticesRouter from '../../src/routes/notices.routes'
import prisma from '../../src/config/prismaClient'

jest.mock('../../src/config/redisClient', () => ({
  redis: {
    get: jest.fn(),
    del: jest.fn(),
    set: jest.fn(),
    quit: jest.fn()
  }
}))

jest.mock('../../src/services/notice.service')

const app = express()
app.use(express.json())
app.use('/', noticesRouter)

describe('NoticeController', () => {
  afterEach(() => {
    jest.clearAllMocks()
  })

  afterAll(async () => {
    if (typeof prisma.$disconnect === 'function') {
      await prisma.$disconnect()
    }
  })

  describe('GET /skills', () => {
    it('має повертати дані про навички', async () => {
      const mockSkills = [{ id: 1, name: 'JavaScript' }]
      ;(NoticeService.skills as jest.Mock).mockResolvedValue(mockSkills)

      const response = await request(app).get('/skills')

      expect(response.status).toBe(200)
      expect(response.body).toEqual(mockSkills)
      expect(NoticeService.skills).toHaveBeenCalled()
    })
  })

  describe('GET /rolesRegister', () => {
    it('має повернути дані rolesRegister', async () => {
      const mockRoles = [{ id: 1, name: 'Admin' }]
      ;(NoticeService.rolesRegister as jest.Mock).mockResolvedValue(mockRoles)

      const response = await request(app).get('/rolesRegister')

      expect(response.status).toBe(200)
      expect(response.body).toEqual(mockRoles)
      expect(NoticeService.rolesRegister).toHaveBeenCalled()
    })
  })

  describe('GET /positions', () => {
    it('має повернути дані про позицію', async () => {
      const mockPositions = [
        { id: 1, name: 'Frontend Developer', category: 'DEVELOPMENT' } // 👈 category — обов'язковий
      ]
      ;(NoticeService.position as jest.Mock).mockResolvedValue(mockPositions)

      const response = await request(app).get('/positions')

      expect(response.status).toBe(200)
      expect(response.body).toEqual(mockPositions)
      expect(NoticeService.position).toHaveBeenCalled()
    })
  })

  describe('GET /sectors', () => {
    it('повинен повернути дані сектора', async () => {
      const mockSectors = [{ id: 1, name: 'IT' }]
      ;(NoticeService.sector as jest.Mock).mockResolvedValue(mockSectors)

      const response = await request(app).get('/sectors')

      expect(response.status).toBe(200)
      expect(response.body).toEqual(mockSectors)
      expect(NoticeService.sector).toHaveBeenCalled()
    })
  })
})
