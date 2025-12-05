import { Controller } from '@backend/shared/application'
import {
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
} from '@backend/shared/database'
import { makeStorageProvider, makeJwtProvider } from '@backend/shared/providers'

import { PrismaWalletsRepository } from '../../../wallets/infra/database/prisma/repositories'
import { AuthenticationTokensUserService } from '../../domain/services/authentication-tokens-user'
import { ConfirmUserAuthenticateUseCase } from '../../domain/use-cases/confirm-user-authenticate'
import {
  PrismaUserConfirmationCodes,
  PrismaUsersRepository,
} from '../../infra/database/prisma/repositories'
import { ConfirmUserAuthenticateController } from '../controllers/confirm-user-authenticate'

export function makeConfirmUserAuthenticateController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)
  const storageProvider = makeStorageProvider()
  const jwtProvider = makeJwtProvider()

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
  const userConfirmationCodesRepository = new PrismaUserConfirmationCodes()
  const walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)

  const authenticationTokensUserService = new AuthenticationTokensUserService(jwtProvider)

  const confirmUserAuthenticateUseCase = new ConfirmUserAuthenticateUseCase(
    usersRepository,
    userConfirmationCodesRepository,
    storageProvider,
    walletsRepository,
    authenticationTokensUserService
  )

  const confirmUserAuthenticateController = new ConfirmUserAuthenticateController(
    confirmUserAuthenticateUseCase
  )

  return confirmUserAuthenticateController
}
