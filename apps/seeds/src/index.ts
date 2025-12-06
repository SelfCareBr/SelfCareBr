/* eslint-disable no-console */

import { prisma } from '@backend/shared/database'

import { consultationsSeed } from './consultations.seed'
import { psychologistsSeed } from './psychologists.seed'
import { usersSeed } from './users.seed'
import { walletSeed } from './wallet.seed'

async function runSeeds() {
  try {
    await walletSeed()
    const users = await usersSeed()
    const psychologists = await psychologistsSeed()
    await consultationsSeed(users, psychologists)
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
