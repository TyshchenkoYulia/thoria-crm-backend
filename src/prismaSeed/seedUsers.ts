import prisma from '../config/prismaClient'
import runSeed from './runSeed'

async function seedUsers() {
  const baseUserData = [
    {
      email: 'alex@example.com',
      firstName: 'Олександр',
      lastName: 'Ніконенко',
      phone: '+380501234523',
      slack: '@alex',
      telegram: '@alex_telegram',
      linkedin: 'https://linkedin.com/in/alexnikon',
      scheduleStart: '08:00',
      scheduleEnd: '16:00',
      userPhoto: '',
      userStartDate: new Date('2024-03-01'),
      growthPlan:
        'Хочу розвиватися як фронтенд-розробник рівня Middle. Планую покращити знання TypeScript, React та тестування. Мета — взяти участь у реальному проєкті та працювати в команді з досвідченими розробниками.',
      experience:
        'Маю понад рік практичного досвіду у фронтенд-розробці та самостійному виконанні навчальних проєктів.',
      roles: ['UI/UX Designer', 'Graphic Designer', 'Business Analyst'],
      skills: ['Flutter', 'React Native', 'SQL', 'MySQL', 'NoSQL', 'Redis']
    },

    {
      email: 'andriy@example.com',
      firstName: 'Андрій',
      lastName: 'Кузьменко',
      phone: '+3805045367809',
      slack: '@andriy',
      telegram: '@andriy_telegram',
      linkedin: 'https://linkedin.com/in/andriy',
      scheduleStart: '09:00',
      scheduleEnd: '17:00',
      userPhoto: '',
      userStartDate: new Date('2024-01-01'),
      growthPlan:
        'Хочу розвиватися як фронтенд-розробник рівня Middle. Планую покращити знання TypeScript, React та тестування. Мета — взяти участь у реальному проєкті та працювати в команді з досвідченими розробниками.',
      experience:
        'Маю понад рік практичного досвіду у фронтенд-розробці та самостійному виконанні навчальних проєктів.',
      roles: ['Back-end Developer', 'Full-stack Developer', 'QA Engineer'],
      skills: ['Flutter', 'PostgreSQL', 'MongoDB', 'NoSQL', 'Redis']
    }
  ]

  for (const userData of baseUserData) {
    const existingUser = await prisma.user.findUnique({
      where: { email: userData.email }
    })

    if (existingUser) {
      console.log(
        `User with email ${userData.email} такий користувач уже існує!!!.`
      )
      continue
    }

    const user = await prisma.user.create({
      data: {
        ...userData,
        password: '',
        target: 'TRAINEE',
        timeZone: {
          connect: {
            timeZone: '(UTC+02:00) Східноєвропейський час (EET) – Київ, Афіни'
          }
        },
        skills: {
          create: userData.skills.map((skill) => ({
            skill: { connect: { name: skill } }
          }))
        },
        roles: {
          create: userData.roles.map((role) => ({
            role: { connect: { name: role } }
          }))
        }
      }
    })

    console.log(`Created user: ${user.email}`)
  }
}

runSeed(seedUsers)
export default seedUsers
