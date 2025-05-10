import prisma from '../config/prismaClient'
import runSeed from './runSeed'
import bcrypt from 'bcrypt'

async function seedUsers() {
  // Очищаємо користувачів
  await prisma.user.deleteMany()

  // Створюємо часову зону, якщо її немає
  const timeZone = await prisma.timeZone.upsert({
    where: { timeZone: 'UTC' },
    update: {},
    create: { timeZone: 'UTC' }
  })

  // Отримуємо 3 скіли і 2 ролі
  const skills = await prisma.skill.findMany({ take: 3 })
  const roles = await prisma.roleRegister.findMany({ take: 2 })

  // Базові користувачі
  const baseUserData = [
    {
      email: 'john@example.com',
      firstName: 'John',
      lastName: 'Doe',
      phone: '+123456789',
      slack: '@john',
      telegram: '@john_telegram',
      linkedin: 'https://linkedin.com/in/johndoe',
      scheduleStart: '09:00',
      scheduleEnd: '17:00',
      userPhoto: '',
      userStartDate: new Date('2024-01-01')
    },
    {
      email: 'jane@example.com',
      firstName: 'Jane',
      lastName: 'Smith',
      phone: '+987654321',
      slack: '@jane',
      telegram: '@jane_telegram',
      linkedin: 'https://linkedin.com/in/janesmith',
      scheduleStart: '10:00',
      scheduleEnd: '18:00',
      userPhoto: '',
      userStartDate: new Date('2024-02-01')
    },
    {
      email: 'alex@example.com',
      firstName: 'Alex',
      lastName: 'Johnson',
      phone: '+1122334455',
      slack: '@alex',
      telegram: '@alex_telegram',
      linkedin: 'https://linkedin.com/in/alexjohnson',
      scheduleStart: '08:00',
      scheduleEnd: '16:00',
      userPhoto: '',
      userStartDate: new Date('2024-03-01')
    },
    {
      email: 'maria@example.com',
      firstName: 'Maria',
      lastName: 'Garcia',
      phone: '+9988776655',
      slack: '@maria',
      telegram: '@maria_telegram',
      linkedin: 'https://linkedin.com/in/mariagarcia',
      scheduleStart: '11:00',
      scheduleEnd: '19:00',
      userPhoto: '',
      userStartDate: new Date('2024-04-01')
    },
    {
      email: 'david@example.com',
      firstName: 'David',
      lastName: 'Brown',
      phone: '+4455667788',
      slack: '@david',
      telegram: '@david_telegram',
      linkedin: 'https://linkedin.com/in/davidbrown',
      scheduleStart: '07:00',
      scheduleEnd: '15:00',
      userPhoto: '',
      userStartDate: new Date('2024-05-01')
    }
  ]

  // Створюємо користувачів
  for (const userData of baseUserData) {
    const hashedPassword = await bcrypt.hash('password123', 10)

    const user = await prisma.user.create({
      data: {
        ...userData,
        password: hashedPassword,
        target: 'TRAINEE',
        isVerified: true,
        timeZone: {
          connect: { id: timeZone.id }
        },
        skills: {
          create: skills.map((skill: any) => ({
            skill: { connect: { id: skill.id } }
          }))
        },
        roles: {
          create: roles.map((role: any) => ({
            role: { connect: { id: role.id } }
          }))
        }
      }
    })

    console.log(`Created user: ${user.email}`)
  }
}
runSeed(seedUsers)
export default seedUsers
