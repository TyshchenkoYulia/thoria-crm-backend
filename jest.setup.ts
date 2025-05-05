// Моки залежностей
jest.mock('./src/config/prismaClient', () => ({
  __esModule: true,
  default: {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
      deleteMany: jest.fn()
    },
    $connect: jest.fn()
  }
}))

jest.mock('./src/config/redisClient', () => ({
  redis: {
    get: jest.fn(),
    set: jest.fn(),
    del: jest.fn(),
    quit: jest.fn()
  }
}))

jest.mock('bcryptjs', () => ({
  hash: jest.fn(),
  compare: jest.fn()
}))

jest.mock('jsonwebtoken', () => ({
  sign: jest.fn(),
  verify: jest.fn()
}))

jest.mock('./src/utils/sendEmail', () => ({
  sendAuthenticationEmail: jest.fn()
}))

jest.mock('./src/config/config', () => ({
  __esModule: true,
  default: {
    JWT_SECRET: 'testsecret',
    CLIENT_DOMAIN: 'http://localhost:5173'
  }
}))

beforeEach(() => {
  jest.clearAllMocks()
})
