import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import {
  makeHashProvider,
  makeImageManipulationProvider,
  makeStorageProvider,
} from '@backend/shared/providers'

import { CreateUserUseCase } from '../../domain/use-cases/create-user'
import { PrismaUsersRepository } from '../../infra/database/prisma/repositories'
import { CreateUserController } from '../controllers/create-user'

export function makeCreateUserController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)

  const hashProvider = makeHashProvider()
  const storageProvider = makeStorageProvider()
  const imageManipulationProvider = makeImageManipulationProvider()

  const createUserUseCase = new CreateUserUseCase(
    usersRepository,
    hashProvider,
    storageProvider,
    imageManipulationProvider
  )

  const createUserController = new CreateUserController(createUserUseCase)

  return createUserController
}
