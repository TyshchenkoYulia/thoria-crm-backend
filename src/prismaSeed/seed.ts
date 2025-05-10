// import seedSectors from './seedSectors'
// import seedSkills from './seedSkills'
// import seedPositions from './seedPositions'
// import seedAdmin from './seedAdmin'
// import seedRoles from './seedRoles'
import seedUsers from './seedUsers'

async function main() {
  // await seedSectors()
  // await seedSkills()
  // await seedPositions()
  // await seedAdmin()
  // await seedRoles()
  await seedUsers()
}

main().catch(console.error)
//seed выполняются по одному - с нужного seed снимаем комент
