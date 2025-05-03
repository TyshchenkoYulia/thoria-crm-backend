import prisma from '../src/config/prismaClient'
const mockPrisma = {
  user: {
    findUnique: jest.fn(),
    create: jest.fn(),
    deleteMany: jest.fn()
  },
  $disconnect: jest.fn()
} as unknown as typeof prisma

const mockRedis = {
  get: jest.fn(),
  set: jest.fn(),
  del: jest.fn()
}

const mockBcrypt = {
  hash: jest.fn(),
  compare: jest.fn()
}

const mockJwt = {
  sign: jest.fn()
}

const mockMailer = {
  sendAuthenticationEmail: jest.fn()
}

export { mockPrisma, mockRedis, mockBcrypt, mockJwt, mockMailer }
