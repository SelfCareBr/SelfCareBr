/* eslint-disable no-console */

import { PrismaWalletsRepository, createFakeWallet } from '@backend/modules'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import { appConfig } from '@backend/shared/config'

const contextProvider = makeContextProvider()
const clientManager = new PrismaClientManager(prisma, contextProvider)
const transactionScope = new PrismaTransactionScope(prisma, contextProvider)
const walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)

export async function walletSeed() {
  console.log('🟡 Criando carteiras base...')
  try {
    const selfCareWalletId = appConfig.wallet.selfCareWalletId
    await walletsRepository.save(
      createFakeWallet({
        id: selfCareWalletId,
        balance: 0,
      })
    )

    console.log('🟢 Carteira da plataforma criada/atualizada!')
  } catch (error) {
    console.log('🔴 Erro ao criar carteiras base!')
    throw error
  }
}
