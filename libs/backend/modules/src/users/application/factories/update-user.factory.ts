import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import { makeImageManipulationProvider, makeStorageProvider } from '@backend/shared/providers'

import { UpdateUserUseCase } from '../../domain/use-cases/update-user'
import { PrismaUsersRepository } from '../../infra/database/prisma/repositories'
import { UpdateUserController } from '../controllers/update-user'

export function makeUpdateUserController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)

  const storageProvider = makeStorageProvider()
  const imageManipulationProvider = makeImageManipulationProvider()

  const updateUserUseCase = new UpdateUserUseCase(
    usersRepository,
    storageProvider,
    imageManipulationProvider
  )

  return new UpdateUserController(updateUserUseCase)
}
