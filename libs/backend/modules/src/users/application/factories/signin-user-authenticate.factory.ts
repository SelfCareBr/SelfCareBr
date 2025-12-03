import { Controller } from '@backend/shared/application'
import {
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
} from '@backend/shared/database'
import { makeHashProvider, makeQueueProvider } from '@backend/shared/providers'

import { SigninUserAuthenticateUseCase } from '../../domain/use-cases/signin-user-authenticate'
import {
  PrismaUserConfirmationCodes,
  PrismaUsersRepository,
} from '../../infra/database/prisma/repositories'
import { SigninUserAuthenticateController } from '../controllers/signin-user-authenticate'

export function makeSigninUserAuthenticateController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)
  const queueProvider = makeQueueProvider()

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
  const userConfirmationCodesRepository = new PrismaUserConfirmationCodes()

  const hashProvider = makeHashProvider()

  const signinUserAuthenticateUseCase = new SigninUserAuthenticateUseCase(
    usersRepository,
    userConfirmationCodesRepository,
    hashProvider,
    queueProvider
  )

  const signinUserAuthenticateController = new SigninUserAuthenticateController(
    signinUserAuthenticateUseCase
  )

  return signinUserAuthenticateController
}
