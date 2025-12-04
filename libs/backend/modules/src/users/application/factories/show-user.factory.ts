import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import { makeStorageProvider } from '@backend/shared/providers'

import { PrismaConsultationsRepository } from '../../../consultations/infra/database/prisma/repositories/prisma-consultations.repository'
import { PrismaPsychologistsRepository } from '../../../psychologists/infra/database/prisma/repositories'
import { ShowUserUseCase } from '../../domain'
import { PrismaUsersRepository } from '../../infra/database/prisma/repositories'
import { ShowUserController } from '../controllers'

export function makeShowUserController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
  const consultationsRepository = new PrismaConsultationsRepository(clientManager, transactionScope)
  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)

  const storageProvider = makeStorageProvider()

  const showUserUseCase = new ShowUserUseCase(
    usersRepository,
    consultationsRepository,
    psychologistsRepository,
    storageProvider
  )

  const showUserController = new ShowUserController(showUserUseCase)

  return showUserController
}
