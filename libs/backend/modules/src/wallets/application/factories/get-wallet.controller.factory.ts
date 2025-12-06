import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'

import { PrismaConsultationsRepository } from '../../../consultations/infra/database/prisma/repositories'
import { PrismaPsychologistsRepository } from '../../../psychologists/infra/database/prisma/repositories'
import { PrismaUsersRepository } from '../../../users/infra/database/prisma/repositories'
import { GetWalletUseCase } from '../../domain/use-cases'
import {
  PrismaWalletTransactionsRepository,
  PrismaWalletsRepository,
} from '../../infra/database/prisma/repositories'
import { GetWalletController } from '../controllers/get-wallet/get-wallet.controller'

type ActorType = 'user' | 'psychologist'

export function makeGetWalletController(actorType: ActorType): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
  const walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)
  const walletTransactionsRepository = new PrismaWalletTransactionsRepository(
    clientManager,
    transactionScope
  )
  const consultationsRepository = new PrismaConsultationsRepository(clientManager, transactionScope)

  const useCase = new GetWalletUseCase(
    usersRepository,
    psychologistsRepository,
    walletsRepository,
    walletTransactionsRepository,
    consultationsRepository
  )

  return new GetWalletController(useCase, actorType)
}
