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
import { RequestWithdrawUseCase } from '../../domain/use-cases/request-withdraw/request-withdraw.use-case'
import {
  PrismaWalletTransactionsRepository,
  PrismaWalletsRepository,
} from '../../infra/database/prisma/repositories'
import { RequestWithdrawController } from '../controllers/request-withdraw/request-withdraw.controller'

type ActorType = 'user' | 'psychologist'

export function makeRequestWithdrawController(actorType: ActorType): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)
  const queueProvider: QueueProviderInterface = makeQueueProvider()

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
  const walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)
  const walletTransactionsRepository = new PrismaWalletTransactionsRepository(
    clientManager,
    transactionScope
  )

  const useCase = new RequestWithdrawUseCase(
    usersRepository,
    psychologistsRepository,
    walletsRepository,
    walletTransactionsRepository,
    queueProvider
  )

  return new RequestWithdrawController(useCase, actorType)
}
