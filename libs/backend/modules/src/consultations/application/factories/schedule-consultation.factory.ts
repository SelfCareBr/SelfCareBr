import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import { QueueProviderInterface } from '@backend/shared/contracts'
import { makeQueueProvider } from '@backend/shared/providers'

import { PrismaPsychologistsRepository } from '../../../psychologists/infra/database/prisma/repositories'
import { PrismaUsersRepository } from '../../../users/infra/database/prisma/repositories'
import { ScheduleConsultationUseCase } from '../../domain/use-cases/schedule-consultation'
import { PrismaConsultationsRepository } from '../../infra/database/prisma/repositories'
import {
  PrismaWalletTransactionsRepository,
  PrismaWalletsRepository,
} from '../../../wallets/infra/database'
import { ScheduleConsultationController } from '../controllers/schedule-consultation'

export function makeScheduleConsultationController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)
  const queueProvider: QueueProviderInterface = makeQueueProvider()

  const consultationsRepository = new PrismaConsultationsRepository(clientManager, transactionScope)
  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
  const walletTransactionsRepository = new PrismaWalletTransactionsRepository(
    clientManager,
    transactionScope
  )
  const walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)
  const scheduleConsultationUseCase = new ScheduleConsultationUseCase(
    consultationsRepository,
    psychologistsRepository,
    usersRepository,
    walletTransactionsRepository,
    walletsRepository,
    queueProvider
  )

  return new ScheduleConsultationController(scheduleConsultationUseCase)
}
