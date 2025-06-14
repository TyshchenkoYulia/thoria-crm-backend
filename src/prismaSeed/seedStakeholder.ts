import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function seedStakeholders() {
  const projects = await prisma.project.findMany()

  for (const project of projects) {
    const existingProjectStakeholders =
      await prisma.projectToStakeholder.findMany({
        where: { projectId: project.id }
      })

    if (existingProjectStakeholders.length === 0) {
      // Створюємо 3 унікальних стейкхолдери для кожного проєкту
      const stakeholdersData = [
        {
          firstName: `Андрій`,
          lastName: 'Кравченко',
          email: `andriy.kravchenko.${project.id}@example.com`,
          phone: '+380503456789'
        },
        {
          firstName: `Олена`,
          lastName: 'Ткаченко',
          email: `olena.tkachenko.${project.id}@example.com`,
          phone: '+380506789088'
        },
        {
          firstName: `Ярослав`,
          lastName: 'Зінкевич',
          email: `yaroslav.zinkevych.${project.id}@example.com`,
          phone: '+380503456790'
        }
      ]

      await prisma.stakeholder.createMany({ data: stakeholdersData })

      const stakeholders = await prisma.stakeholder.findMany({
        where: {
          email: {
            in: stakeholdersData.map((s) => s.email)
          }
        }
      })

      const data = stakeholders.map((stakeholder: any) => ({
        projectId: project.id,
        stakeholderId: stakeholder.id
      }))

      await prisma.projectToStakeholder.createMany({ data })
    }
  }

  console.log(`Stakeholders created for ${projects.length} projects`)
}

async function runSeed(seedFn: () => Promise<void>) {
  try {
    await seedFn()
  } catch (error) {
    console.error('Error during seed:', error)
  } finally {
    await prisma.$disconnect()
  }
}

runSeed(seedStakeholders)

export default seedStakeholders
