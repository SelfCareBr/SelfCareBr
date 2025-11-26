import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import { makeStorageProvider } from '@backend/shared/providers'

import { ListUsersUseCase } from '../../domain'
import { PrismaUsersRepository } from '../../infra/database/prisma/repositories'
import { ListUsersController } from '../controllers'

export function makeListUsersController(): Controller {
  const contextProvider = makeContextProvider()
  const storageProvider = makeStorageProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)

  const listUsersUseCase = new ListUsersUseCase(usersRepository, storageProvider)

  const listUsersController = new ListUsersController(listUsersUseCase)

  return listUsersController
}
