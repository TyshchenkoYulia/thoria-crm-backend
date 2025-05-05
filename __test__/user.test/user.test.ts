import request from 'supertest'
import app from '../../src/config/server'
import userRouter from '../../src/routes/user.routes'
import prisma from '../../src/config/prismaClient'
import { redis } from '../../src/config/redisClient'
import * as jwt from 'jsonwebtoken'

app.use('/api/users', userRouter)

const mockUser = {
  id: 'user-id',
  email: 'test@example.com',
  firstName: 'Test',
  password: 'hashedPassword'
}

jest.mock('../../src/config/prismaClient', () => ({
  __esModule: true,
  default: {
    user: {
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      deleteMany: jest.fn()
    },
    $connect: jest.fn().mockResolvedValue(undefined),
    $disconnect: jest.fn().mockResolvedValue(undefined)
  }
}))

jest.mock('../../src/config/redisClient', () => ({
  redis: {
    set: jest.fn(),
    get: jest.fn(),
    del: jest.fn(),
    on: jest.fn(),
    quit: jest.fn().mockResolvedValue(undefined)
  }
}))

jest.mock('jsonwebtoken', () => ({
  sign: jest.fn(() => 'mocked-jwt-token'),
  verify: jest.fn(() => ({ email: 'test@example.com' }))
}))

jest.mock('../../src/utils/sendEmail') // ← Виправлено шлях

describe('User Routes', () => {
  afterEach(() => {
    jest.clearAllMocks()
  })

  describe('POST /api/users/request-password-reset', () => {
    it('повертає помилку, якщо користувача не знайдено', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(null)

      const res = await request(app)
        .post('/api/users/request-password-reset')
        .send({ email: 'nonexistent@example.com' })

      console.log(res.status, res.body)

      expect(res.status).toBe(404)
      expect(res.body).toHaveProperty(
        'message',
        'Користувач не зареєстрований.'
      )
    })
  })

  describe('POST /api/users/reset-password', () => {
    const token = 'mocked-jwt-token'

    beforeAll(() => {
      process.env.JWT_SECRET = 'test_secret'
    })

    it('скидає пароль, якщо токен дійсний', async () => {
      ;(redis.get as jest.Mock).mockResolvedValue('test@example.com')
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser)
      ;(prisma.user.update as jest.Mock).mockResolvedValue({
        ...mockUser,
        password: 'newPassword123'
      })

      const res = await request(app)
        .post('/api/users/reset-password')
        .send({ password: 'newPassword123', token })

      expect(res.status).toBe(200)
      expect(prisma.user.update).toHaveBeenCalled()
    })

    it('повертає помилку, якщо токен недійсний', async () => {
      ;(jwt.verify as jest.Mock).mockImplementation(() => {
        throw new Error('Invalid token')
      })

      const res = await request(app)
        .post('/api/users/reset-password')
        .send({ password: 'newPassword123', token: 'invalid-token' })

      expect(res.status).toBe(500)
    })

    it('повертає помилку, якщо токен не знайдено в Redis', async () => {
      ;(redis.get as jest.Mock).mockResolvedValue(null)

      const res = await request(app)
        .post('/api/users/reset-password')
        .send({ password: 'newPassword123', token })

      expect(res.status).toBe(500)
    })
  })

  describe('POST /api/users/delete-by-email', () => {
    it('видаляє користувача, якщо він існує', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser)
      ;(prisma.user.delete as jest.Mock).mockResolvedValue(mockUser)

      const res = await request(app)
        .post('/api/users/delete-by-email')
        .send({ email: mockUser.email })

      expect(res.status).toBe(200)
      expect(prisma.user.delete).toHaveBeenCalledWith({
        where: { email: mockUser.email }
      })
    })

    it('повертає помилку, якщо користувача не знайдено', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(null)

      const res = await request(app)
        .post('/api/users/delete-by-email')
        .send({ email: 'missing@example.com' })

      expect(res.status).toBe(500)
    })
  })
})
