import express, { Request, Response, NextFunction } from 'express'
import request from 'supertest'
import authRouter from '../../src/routes/auth.routes'
import prisma from '../../src/config/prismaClient'
import { redis } from '../../src/config/redisClient'
import { sendAuthenticationEmail } from '../../src/utils/sendEmail'

import * as bcrypt from 'bcryptjs'
import * as jwt from 'jsonwebtoken'

jest.mock('bcryptjs', () => ({
  hash: jest.fn(),
  compare: jest.fn()
}))

jest.mock('jsonwebtoken', () => ({
  sign: jest.fn(),
  verify: jest.fn()
}))

jest.mock('../../src/config/config', () => ({
  __esModule: true,
  default: {
    JWT_SECRET: 'testsecret',
    CLIENT_DOMAIN: 'http://localhost:5173'
  }
}))

jest.mock('../../src/config/prismaClient', () => ({
  __esModule: true,
  default: {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
      deleteMany: jest.fn()
    }
  }
}))

jest.mock('../../src/config/redisClient', () => ({
  redis: {
    get: jest.fn(),
    del: jest.fn(),
    set: jest.fn(),
    quit: jest.fn()
  }
}))

jest.mock('../../src/utils/sendEmail', () => ({
  sendAuthenticationEmail: jest.fn()
}))

const app = express()
app.use(express.json())
app.use('/', authRouter)

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  res.setHeader('Content-Type', 'application/json')
  const status = err.status || 500
  const message = err.message || 'Internal Server Error'
  res.status(status).json({ message, status })
})

describe('Auth Routes', () => {
  const userData = {
    email: 'test@example.com',
    password: '1qazxsw2',
    firstName: 'Existing',
    lastName: 'LastName',
    phone: '+380501234567',
    scheduleStart: '09:00',
    scheduleEnd: '18:00',
    linkedin: 'https://linkedin.com/in/existinguser',
    timeZone: 'Europe/Kyiv',
    skills: ['JavaScript'],
    roles: ['Admin']
  }

  afterEach(jest.clearAllMocks)

  describe('POST /check-email', () => {
    it('повертає якщо користувач зареєстрований', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
        id: 1,
        email: 'test@example.com'
      })

      const res = await request(app)
        .post('/check-email')
        .send({ email: 'test@example.com' })

      expect(res.status).toBe(200)
      expect(res.body).toEqual({
        message: 'Користувач зареєстрований',
        isCreated: true
      })
    })

    it('повертає якщо користувач зареєстрований', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(null)

      const res = await request(app)
        .post('/check-email')
        .send({ email: 'test@example.com' })

      expect(res.status).toBe(200)
      expect(res.body).toEqual({
        message: 'Користувача не знайдено',
        isCreated: false
      })
    })
  })

  describe('POST /register', () => {
    it('слід зареєструватися та надіслати лист з підтвердженням електронною поштою', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(null)
      ;(bcrypt.hash as jest.Mock).mockResolvedValue('hashedpassword')
      ;(jwt.sign as jest.Mock).mockReturnValue('mockedtoken')
      ;(redis.set as jest.Mock).mockResolvedValue(null)

      const res = await request(app).post('/register').send(userData)

      expect(res.status).toBe(200)
      expect(res.body.message).toBe('Лист підтвердження відправлено на пошту.')
      expect(sendAuthenticationEmail).toHaveBeenCalledWith(
        'Existing',
        'test@example.com',
        expect.stringContaining('/register/verify-email?token=mockedtoken')
      )
    })

    it('повертає 409 якщо користувач вже існує', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ id: 1 })

      const res = await request(app).post('/register').send(userData)
      expect(res.status).toBe(409)
    })
  })

  describe('POST /login', () => {
    it('має увійти та повернути токен', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
        id: 1,
        email: 'test@example.com',
        password: 'hashedPassword',
        emailVerified: true
      })
      ;(bcrypt.compare as jest.Mock).mockResolvedValue(true)
      ;(jwt.sign as jest.Mock).mockReturnValue('mockedaccesstoken')

      const res = await request(app)
        .post('/login')
        .send({ email: 'test@example.com', password: '1qazxsw2' })

      expect(res.status).toBe(200)
      expect(res.body).toHaveProperty('token', 'mockedaccesstoken')
    })

    it('має бути помилка входу, якщо користувача не знайдено', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(null)

      const res = await request(app)
        .post('/login')
        .send({ email: 'gtest@example.com', password: '1qazxsw2' })

      expect(res.status).toBe(404)
    })

    it('не вдасться ввійти, якщо пароль неправильний', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({
        id: 1,
        email: 'test@example.com',
        password: 'hashedpassword'
      })
      ;(bcrypt.compare as jest.Mock).mockResolvedValue(false)

      const res = await request(app).post('/login').send({
        email: 'test@example.com',
        password: 'wrongpassword'
      })

      expect(res.status).toBe(401)
    })
  })

  describe('GET /verify-email', () => {
    const testUser = {
      email: 'verifyuser@example.com',
      password: 'Test1234!',
      firstName: 'Verify',
      lastName: 'User',
      roles: ['User'],
      skills: ['Node.js'],
      timeZone: 'UTC',
      isVerified: true
    }

    afterAll(async () => {
      await prisma.user.deleteMany({ where: { email: testUser.email } })
      await redis.quit()
      await prisma.$disconnect()
    })

    it('має повернути 400, якщо токен відсутній', async () => {
      const res = await request(app).get('/verify-email')
      expect(res.status).toBe(400)
      expect(res.text).toContain('Токен відсутній')
    })

    it('має підтвердити електронну пошту, створити користувача та повернути 201', async () => {
      const token = 'validtoken'

      ;(jwt.verify as jest.Mock).mockReturnValue({ email: testUser.email })
      ;(jwt.sign as jest.Mock).mockReturnValue(token)
      ;(redis.set as jest.Mock).mockResolvedValue(null)
      ;(redis.get as jest.Mock).mockResolvedValue(JSON.stringify(testUser))
      ;(prisma.user.create as jest.Mock).mockResolvedValue({
        email: testUser.email
      })
      const mockSession = {
        destroy: jest.fn((cb) => cb(null))
      }
      // @ts-ignore - примусово вставляємо session
      app.request.session = mockSession
      const res = await request(app).get(`/verify-email?token=${token}`)
      expect(res.status).toBe(201)
      expect(res.body.message).toBe('Користувач успішно зареєстрований')
      expect(res.body.user).toBe(testUser.email)
    })

    it('має повернути 500, якщо токен недійсний або закінчилась сесія ', async () => {
      const token = 'expiredtoken'
      ;(jwt.verify as jest.Mock).mockReturnValue({
        email: 'verifyuser@example.com'
      })
      ;(redis.get as jest.Mock).mockResolvedValue(null)

      const res = await request(app).get(`/verify-email?token=${token}`)

      expect(res.status).toBe(500)
      expect(res.body.message).toBe('Помилка при створені користувача.')
    })
  })
})
