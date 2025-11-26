import { Controller } from '@backend/shared/application'
import {
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
} from '@backend/shared/database'
import { makeJwtProvider, makeHashProvider, makeStorageProvider } from '@backend/shared/providers'

import { ForgotUserPasswordUseCase } from '../../domain'
import { AuthenticationTokensUserService } from '../../domain/services'
import { PrismaUsersRepository } from '../../infra'
import { ForgotUserPasswordController } from '../controllers'

export function makeForgotUserPasswordController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)

  const jwtProvider = makeJwtProvider()
  const hashProvider = makeHashProvider()
  const storageProvider = makeStorageProvider()

  const authenticationTokensUserService = new AuthenticationTokensUserService(jwtProvider)

  const forgotUserPasswordUseCase = new ForgotUserPasswordUseCase(
    usersRepository,
    jwtProvider,
    hashProvider,
    storageProvider,
    authenticationTokensUserService
  )

  const forgotUserPasswordController = new ForgotUserPasswordController(forgotUserPasswordUseCase)

  return forgotUserPasswordController
}
