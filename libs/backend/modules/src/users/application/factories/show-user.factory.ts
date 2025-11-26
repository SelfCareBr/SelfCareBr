import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import { makeStorageProvider } from '@backend/shared/providers'

import { ShowUserUseCase } from '../../domain'
import { PrismaUsersRepository } from '../../infra/database/prisma/repositories'
import { ShowUserController } from '../controllers'

export function makeShowUserController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)

  const storageProvider = makeStorageProvider()

  const showUserUseCase = new ShowUserUseCase(usersRepository, storageProvider)

  const showUserController = new ShowUserController(showUserUseCase)

  return showUserController
}
