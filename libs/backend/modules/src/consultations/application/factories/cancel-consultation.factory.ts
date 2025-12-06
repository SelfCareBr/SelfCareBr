import { Controller } from '@backend/shared/application'
import { QueueProviderInterface } from '@backend/shared/contracts'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import { makeQueueProvider } from '@backend/shared/providers'

import { PrismaPsychologistsRepository } from '../../../psychologists/infra/database/prisma/repositories'
import { PrismaUsersRepository } from '../../../users/infra/database/prisma/repositories'
import {
  PrismaWalletTransactionsRepository,
  PrismaWalletsRepository,
} from '../../../wallets/infra/database'
import { CancelConsultationUseCase } from '../../domain/use-cases/cancel-consultation'
import { PrismaConsultationsRepository } from '../../infra/database/prisma/repositories'
import { CancelConsultationController } from '../controllers/cancel-consultation'

export function makeCancelConsultationController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)
  const queueProvider: QueueProviderInterface = makeQueueProvider()

  const consultationsRepository = new PrismaConsultationsRepository(clientManager, transactionScope)
  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
  const walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)
  const walletTransactionsRepository = new PrismaWalletTransactionsRepository(
    clientManager,
    transactionScope
  )

  const useCase = new CancelConsultationUseCase(
    consultationsRepository,
    psychologistsRepository,
    usersRepository,
    walletsRepository,
    walletTransactionsRepository,
    queueProvider
  )

  return new CancelConsultationController(useCase)
}
