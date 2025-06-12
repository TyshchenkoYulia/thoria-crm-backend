import prisma from '../config/prismaClient'
import runSeed from './runSeed'

const projects = [
  {
    name: 'Тестовий проєкт1',
    photo: 'https://example.com/project.jpg',
    shortDescription: 'Короткий опис',
    description: 'Повний опис тестового проєкту.',
    goals: 'Успішно протестувати проєкти!!!.',
    projectStartDate: new Date('2025-06-01'),
    deadline: new Date('2025-08-01'),
    projectStatus: 'unstaffed',
    sectorName: 'Тестовий сектор'
  },
  {
    name: 'Тестовий проєкт2',
    photo: 'https://example.com/project.jpg',
    shortDescription: 'Короткий опис',
    description: 'Повний опис тестового проєкту.',
    goals: 'Успішно протестувати проєкти!!!.',
    projectStartDate: new Date('2025-06-10'),
    deadline: new Date('2025-09-15'),
    projectStatus: 'staffed',
    sectorName: 'E-commerce'
  },
  {
    name: 'Тестовий проєкт3',
    photo: 'https://example.com/project.jpg',
    shortDescription: 'Короткий опис',
    description: 'Повний опис тестового проєкту.',
    goals: 'Успішно протестувати проєкти!!!.',
    projectStartDate: new Date('2025-06-15'),
    deadline: new Date('2025-09-01'),
    projectStatus: 'unstaffed',
    sectorName: 'Gaming'
  },
  {
    name: 'Тестовий проєкт4',
    photo: 'https://example.com/project.jpg',
    shortDescription: 'Короткий опис',
    description: 'Повний опис тестового проєкту.',
    goals: 'Успішно протестувати проєкти!!!.',
    projectStartDate: new Date('2025-06-20'),
    deadline: new Date('2025-10-01'),
    projectStatus: 'blocked',
    sectorName: 'E-commerce'
  },
  {
    name: 'Тестовий проєкт5',
    photo: 'https://example.com/project.jpg',
    shortDescription: 'Короткий опис',
    description: 'Повний опис тестового проєкту.',
    goals: 'Успішно протестувати проєкти!!!.',
    projectStartDate: new Date('2025-07-01'),
    deadline: new Date('2025-10-15'),
    projectStatus: 'unstaffed',
    sectorName: 'HR Tech'
  },
  {
    name: 'Тестовий проєкт6',
    photo: 'https://example.com/project.jpg',
    shortDescription: 'Короткий опис',
    description: 'Повний опис тестового проєкту.',
    goals: 'Успішно протестувати проєкти!!!.',
    projectStartDate: new Date('2025-07-10'),
    deadline: new Date('2025-11-01'),
    projectStatus: 'frozen',
    sectorName: 'FinTech'
  }
]

async function seedProjects() {
  await prisma.project.deleteMany()

  for (const project of projects) {
    // Знаходимо або створюємо відповідний сектор
    const sector = await prisma.sector.upsert({
      where: { name: project.sectorName },
      update: {},
      create: { name: project.sectorName }
    })

    // Створюємо проєкт
    await prisma.project.create({
      data: {
        name: project.name,
        photo: project.photo,
        shortDescription: project.shortDescription,
        description: project.description,
        goals: project.goals,
        projectStartDate: project.projectStartDate,
        deadline: project.deadline,
        projectStatus: project.projectStatus as any,
        sectorId: sector.id
      }
    })
  }
}

runSeed(seedProjects)

export default seedProjects
