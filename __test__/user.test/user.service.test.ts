import UserService from '../../src/services/user.service'
import prisma from '../../src/config/prismaClient'
import { redis } from '../../src/config/redisClient'
import * as jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { sendPasswordResetEmail } from '../../src/utils/sendEmail'

jest.mock('../../src/config/prismaClient', () => ({
  __esModule: true,
  default: {
    user: {
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      deleteMany: jest.fn()
    }
  }
}))

jest.mock('../../src/config/redisClient', () => ({
  redis: {
    set: jest.fn(),
    get: jest.fn(),
    del: jest.fn()
  }
}))

jest.mock('jsonwebtoken', () => ({
  sign: jest.fn(() => 'mocked-token'),
  verify: jest.fn(() => ({ email: 'test@example.com' }))
}))

jest.mock('bcryptjs', () => ({
  hash: jest.fn().mockResolvedValue('hashed-password'),
  compare: jest.fn().mockResolvedValue(true)
}))

jest.mock('../../src/utils/sendEmail', () => ({
  sendPasswordResetEmail: jest.fn()
}))

const userService = new UserService()

describe('UserService', () => {
  const mockUser = {
    id: 'user-id',
    email: 'test@example.com',
    firstName: 'Test',
    password: 'original-hash'
  }

  afterEach(() => {
    jest.clearAllMocks()
  })

  describe('requestPasswordReset', () => {
    it('кидає помилку, якщо користувача не існує', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(null)

      await expect(
        userService.requestPasswordReset('nonexistent@example.com')
      ).rejects.toThrow('Користувач не зареєстрований.')
    })

    it('надсилає email, якщо користувач існує', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser)

      const result = await userService.requestPasswordReset(mockUser.email)

      expect(jwt.sign).toHaveBeenCalled()
      expect(redis.set).toHaveBeenCalledWith(
        'mocked-token',
        mockUser.email,
        'EX',
        600
      )
      expect(sendPasswordResetEmail).toHaveBeenCalled()
      expect(result).toBe('Лист для відновлення паролю відправлено на пошту.')
    })
  })

  describe('passwordReset', () => {
    it('успішно змінює пароль', async () => {
      ;(redis.get as jest.Mock).mockResolvedValue(mockUser.email)
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser)
      ;(prisma.user.update as jest.Mock).mockResolvedValue({
        ...mockUser,
        password: 'hashed-password'
      })

      // Log to ensure bcrypt.hash is being called
      console.log(bcrypt.hash)

      const result = await userService.passwordReset(
        'newPass123',
        'mocked-token'
      )

      expect(jwt.verify).toHaveBeenCalled()
      expect(redis.get).toHaveBeenCalledWith('mocked-token')
      expect(redis.del).toHaveBeenCalledWith('mocked-token')
      expect(bcrypt.hash).toHaveBeenCalledWith('newPass123', 10)
      expect(prisma.user.update).toHaveBeenCalled()
      expect(result).toBe('Пароль успішно змінено.')
    })

    it('кидає помилку, якщо токен недійсний', async () => {
      ;(jwt.verify as jest.Mock).mockImplementation(() => {
        throw new Error('Invalid token')
      })

      await expect(
        userService.passwordReset('newPass123', 'bad-token')
      ).rejects.toThrow('Недійсний або протермінований токен.')
    })

    it('кидає помилку, якщо токен відсутній в Redis', async () => {
      ;(redis.get as jest.Mock).mockResolvedValue(null)

      await expect(
        userService.passwordReset('newPass123', 'mocked-token')
      ).rejects.toThrow('Недійсний або протермінований токен.')
    })

    it('кидає помилку, якщо користувача не знайдено', async () => {
      ;(redis.get as jest.Mock).mockResolvedValueOnce(mockUser.email)
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser)
      ;(redis.get as jest.Mock).mockResolvedValueOnce(null)

      await expect(
        userService.passwordReset('newPass123', 'mocked-token')
      ).rejects.toThrow('Недійсний або протермінований токен.')
    })
  })

  describe('deleteByEmail', () => {
    it('видаляє користувача, якщо він існує', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser)(
        prisma.user.delete as jest.Mock
      )

      const result = await userService.deleteByEmail(mockUser.email)

      expect(prisma.user.delete).toHaveBeenCalledWith({
        where: { email: mockUser.email }
      })
      expect(result).toBe(`Користувач ${mockUser.email} успішно  видалений`)
    })

    it('кидає помилку, якщо користувача не знайдено', async () => {
      ;(prisma.user.findUnique as jest.Mock).mockResolvedValue(null)

      await expect(
        userService.deleteByEmail('missing@example.com')
      ).rejects.toThrow('Користувач не зареєстрований.')
    })
  })

  describe('deleteAll', () => {
    it('видаляє всіх користувачів', async () => {
      ;(prisma.user.deleteMany as jest.Mock).mockResolvedValue({})

      const result = await userService.deleteAll()

      expect(prisma.user.deleteMany).toHaveBeenCalled()
      expect(result).toBe('Всі користувачі успішно видалені')
    })
  })
})
