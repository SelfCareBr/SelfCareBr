/* eslint-disable no-console */

import { prisma } from '@backend/shared/database'

import { psychologistsSeed } from './psychologists.seed'
import { usersSeed } from './users.seed'

async function runSeeds() {
  try {
    await usersSeed()
    await psychologistsSeed()
    console.log('🟢 Seeds executadas com sucesso!')
  } catch (err) {
    console.log('🔴 Erro ao executar seeds!')
    throw err
  }
}

runSeeds()
  .then(async () => {
    await prisma.$disconnect()
    process.exit(0)
  })
  .catch(async (e) => {
    await prisma.$disconnect()
    console.error(e)
    process.exit(1)
  })
