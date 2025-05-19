import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import config from '../config/config'
import prisma from '../config/prismaClient'
import { redis } from '../config/redisClient'
import { User } from '../types/dto/UserDto'
import { sendPasswordResetEmail } from '../utils/sendEmail'

class UserService {
  async requestPasswordReset(email: string) {
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      const error: any = new Error('Користувач не зареєстрований.')
      error.status = 404
      throw error
    }

    const token = jwt.sign({ email }, config.JWT_SECRET, { expiresIn: '10m' })

    const resetLink = `${config.CLIENT_DOMAIN}/login/new-password?token=${token}`

    await redis.set(token, email, 'EX', 600)

    await sendPasswordResetEmail(user.firstName, email, resetLink)

    return 'Лист для відновлення паролю відправлено на пошту.'
  }

  async passwordReset(password: string, token: string) {
    let decoded
    try {
      decoded = jwt.verify(token, config.JWT_SECRET) as { email: string }
    } catch (err) {
      throw new Error('Недійсний або протермінований токен.')
    }

    const redisEmail = await redis.get(token)
    if (!redisEmail || redisEmail !== decoded.email) {
      throw new Error('Токен недійсний або вже використаний')
    }
    await redis.del(token)

    const user = await prisma.user.findUnique({
      where: { email: decoded.email }
    })

    if (!user) {
      throw new Error('Користувач не зареєстрований.')
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword }
    })

    return 'Пароль успішно змінено.'
  }

  async deleteByEmail(email: string) {
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      throw new Error('Користувач не зареєстрований.')
    }
    await prisma.user.delete({ where: { email: email } })
    return `Користувач ${email} успішно  видалений`
  }
  async getAllUsers(): Promise<
    { id: number; firstName: string; lastName: string }[]
  > {
    try {
      const users = await prisma.user.findMany({
        where: { isAdmin: false },
        select: {
          id: true,
          firstName: true,
          lastName: true
        }
      })

      if (users.length === 0) {
        console.log('Список користувачів порожній')
      }

      return users
    } catch (error) {
      console.error('Помилка при отриманні користувачів:', error)
      throw new Error('Не вдалося отримати список користувачів')
    }
  }

  async getUserById(id: number): Promise<User> {
    const user = await prisma.user.findUnique({
      where: { id: id },
      include: {
        timeZone: true,
        roles: { include: { role: true } },
        skills: { include: { skill: true } },
        projects: { include: { project: true } }
      }
    })

    if (!user) {
      const error: any = new Error('Користувача не знайдено.')
      console.log(error)
      error.status = 404
      throw error
    }

    return {
      id: user.id,
      email: user.email,
      target: user.target,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
      userPhoto: user.userPhoto || '',
      linkedin: user.linkedin || '',
      timeZone: user.timeZone?.timeZone,
      slack: user.slack || '',
      telegram: user.telegram || '',
      scheduleStart: user.scheduleStart,
      scheduleEnd: user.scheduleEnd,
      userStartDate: user.userStartDate,
      growthPlan: user.growthPlan || '',
      experience: user.experience || '',
      roles: user.roles.map((r: any) => r.role.name),
      skills: user.skills.map((s: any) => s.skill.name),
      projects: user.projects.map((p: any) => p.project.name)
    }
  }

  async deleteAll() {
    await prisma.user.deleteMany({})
    return 'Всі користувачі успішно видалені'
  }
}
export default UserService
