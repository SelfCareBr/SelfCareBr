import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import { makeJwtProvider } from '@backend/shared/providers'

import { RefreshUserTokenUseCase } from '../../domain'
import { AuthenticationTokensUserService } from '../../domain/services'
import { PrismaUsersRepository } from '../../infra/database/prisma/repositories'
import { RefreshUserTokenController } from '../controllers'

export function makeRefreshUserTokenController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
  const jwtProvider = makeJwtProvider()
  const authenticationTokensUserService = new AuthenticationTokensUserService(jwtProvider)

  const refreshUserTokenUseCase = new RefreshUserTokenUseCase(
    usersRepository,
    jwtProvider,
    authenticationTokensUserService
  )

  return new RefreshUserTokenController(refreshUserTokenUseCase)
}
