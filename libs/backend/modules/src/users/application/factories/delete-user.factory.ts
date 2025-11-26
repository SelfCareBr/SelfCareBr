import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'

import { DeleteUserUseCase } from '../../domain/use-cases/delete-user'
import { PrismaUsersRepository } from '../../infra/database/prisma/repositories'
import { DeleteUserController } from '../controllers/delete-user'

export function makeDeleteUserController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)

  const deleteUserUseCase = new DeleteUserUseCase(usersRepository)

  return new DeleteUserController(deleteUserUseCase)
}
