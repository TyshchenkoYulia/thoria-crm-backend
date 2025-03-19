import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import config from '../config/config'
import prisma from '../config/prismaClient'
import { LoginUserDto } from '../types/dto/LoginUserDto'
import { RegisterUserDto } from '../types/dto/RegisterUserDto'

export class AuthService {
  static async register(data: RegisterUserDto) {
    const email = data.email
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      throw new Error('User already exists.')
    }

    const hashedPassword = await bcrypt.hash(data.password, 10)

    const newUser = await prisma.user.create({
      data: {
        ...data,
        password: hashedPassword
      }
    })

    return newUser
  }

  static async login(data: LoginUserDto) {
    const { email, password } = data
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (!existingUser) {
      throw new Error('User is not registered.')
    }
    const isPasswordCorrect = await bcrypt.compare(
      password,
      existingUser.password
    )
    if (!isPasswordCorrect) {
      throw new Error('Invalid password.')
    }

    const accessToken = await jwt.sign(
      { userId: existingUser.id, email: existingUser.email },
      config.JWT_SECRET,
      { expiresIn: '1h' }
    )

    return { accessToken }
  }
}
