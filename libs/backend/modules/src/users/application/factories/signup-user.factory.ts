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

import { PrismaWalletsRepository } from '../../../wallets/infra/database/prisma/repositories'
import { SignupUserUseCase } from '../../domain/use-cases/signup-user'
import { PrismaUsersRepository } from '../../infra/database/prisma/repositories'
import { SignupUserController } from '../controllers/signup-user'

export function makeSignupUserController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
  const walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)

  const hashProvider = makeHashProvider()
  const storageProvider = makeStorageProvider()
  const imageManipulationProvider = makeImageManipulationProvider()

  const signupUserUseCase = new SignupUserUseCase(
    usersRepository,
    walletsRepository,
    hashProvider,
    storageProvider,
    imageManipulationProvider
  )

  const signupUserController = new SignupUserController(signupUserUseCase)

  return signupUserController
}
