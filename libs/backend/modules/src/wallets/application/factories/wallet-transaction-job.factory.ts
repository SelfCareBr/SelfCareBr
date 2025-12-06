import {
  makeContextProvider,
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
} from '@backend/shared/database'

import { PrismaConsultationsRepository } from '../../../consultations/infra/database/prisma/repositories'
import { PrismaWalletTransactionsRepository, PrismaWalletsRepository } from '../../infra/database'
import { WalletTransactionJob } from '../jobs/wallet-transaction.job'

export function makeWalletTransactionJob() {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const walletTransactionsRepository = new PrismaWalletTransactionsRepository(
    clientManager,
    transactionScope
  )
  const walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)
  const consultationsRepository = new PrismaConsultationsRepository(clientManager, transactionScope)

  return WalletTransactionJob.create({
    walletTransactionsRepository,
    walletsRepository,
    transactionScope,
    consultationsRepository,
  })
}
