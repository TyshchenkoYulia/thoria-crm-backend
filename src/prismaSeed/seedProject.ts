import prisma from '../config/prismaClient'
import runSeed from './runSeed'

const projects = [
  {
    name: 'Тестовий проєкт',
    photo: 'https://example.com/project.jpg',
    shortDescription: 'Короткий опис',
    description: 'Повний опис тестового проєкту.',
    projectStartDate: new Date('2025-06-01'),
    deadline: new Date('2025-08-01'),
    projectStatus: 'unstaffed',
    sectorName: 'Тестовий сектор'
  },
  {
    name: 'Тестовий проєкт',
    photo: 'https://example.com/project.jpg',
    shortDescription: 'Короткий опис',
    description: 'Повний опис тестового проєкту.',
    projectStartDate: new Date('2025-06-10'),
    deadline: new Date('2025-09-15'),
    projectStatus: 'staffed',
    sectorName: 'E-commerce'
  },
  {
    name: 'Тестовий проєкт',
    photo: 'https://example.com/project.jpg',
    shortDescription: 'Короткий опис',
    description: 'Повний опис тестового проєкту.',
    projectStartDate: new Date('2025-06-15'),
    deadline: new Date('2025-09-01'),
    projectStatus: 'unstaffed',
    sectorName: 'Gaming'
  },
  {
    name: 'Тестовий проєкт',
    photo: 'https://example.com/project.jpg',
    shortDescription: 'Короткий опис',
    description: 'Повний опис тестового проєкту.',
    projectStartDate: new Date('2025-06-20'),
    deadline: new Date('2025-10-01'),
    projectStatus: 'staffed',
    sectorName: 'E-commerce'
  },
  {
    name: 'Тестовий проєкт',
    photo: 'https://example.com/project.jpg',
    shortDescription: 'Короткий опис',
    description: 'Повний опис тестового проєкту.',
    projectStartDate: new Date('2025-07-01'),
    deadline: new Date('2025-10-15'),
    projectStatus: 'staffed',
    sectorName: 'HR Tech'
  },
  {
    name: 'Тестовий проєкт',
    photo: 'https://example.com/project.jpg',
    shortDescription: 'Короткий опис',
    description: 'Повний опис тестового проєкту.',
    projectStartDate: new Date('2025-07-10'),
    deadline: new Date('2025-11-01'),
    projectStatus: 'blocked',
    sectorName: 'FinTech'
  }
]

async function seedProjects() {
  //await prisma.project.deleteMany()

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
