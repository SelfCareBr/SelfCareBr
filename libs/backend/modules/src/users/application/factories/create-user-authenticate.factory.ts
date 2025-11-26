import { Controller } from '@backend/shared/application'
import {
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
} from '@backend/shared/database'
import { makeHashProvider, makeQueueProvider } from '@backend/shared/providers'

import { CreateUserAuthenticateUseCase } from '../../domain/use-cases/create-user-authenticate'
import {
  PrismaUserConfirmationCodes,
  PrismaUsersRepository,
} from '../../infra/database/prisma/repositories'
import { CreateUserAuthenticateController } from '../controllers/create-user-authenticate'

export function makeCreateUserAuthenticateController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)
  const queueProvider = makeQueueProvider()

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
  const userConfirmationCodesRepository = new PrismaUserConfirmationCodes()

  const hashProvider = makeHashProvider()

  const createUserAuthenticateUseCase = new CreateUserAuthenticateUseCase(
    usersRepository,
    userConfirmationCodesRepository,
    hashProvider,
    queueProvider
  )

  const createUserAuthenticateController = new CreateUserAuthenticateController(
    createUserAuthenticateUseCase
  )

  return createUserAuthenticateController
}
