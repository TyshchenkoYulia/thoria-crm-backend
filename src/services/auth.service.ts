// Логіка для реєстрації, логіну, виходу
import bcrypt from 'bcryptjs'
import prisma from '../config/prismaClient'

// Тестовий приклад
export const registerUser = async (email: string, password: string) => {
  const existingUser = await prisma.user.findUnique({
    where: { email }
  })

  if (existingUser) {
    throw new Error('User already exists.')
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  const newUser = await prisma.user.create({
    data: {
      email,
      password: hashedPassword
    }
  })

  return newUser
}
