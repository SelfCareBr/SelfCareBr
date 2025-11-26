import { Controller } from '@backend/shared/application'
import {
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
} from '@backend/shared/database'
import { makeJwtProvider } from '@backend/shared/providers'

import { UserForgotConfirmUseCase } from '../../domain'
import { ConfirmationCodesUserService } from '../../domain/services'
import {
  PrismaUsersRepository,
  PrismaUserConfirmationCodes,
} from '../../infra/database/prisma/repositories'
import { UserForgotConfirmController } from '../controllers'

export function makeUserForgotConfirmController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
  const userConfirmationCodesRepository = new PrismaUserConfirmationCodes()

  const jwtProvider = makeJwtProvider()

  const confirmationCodesUserService = new ConfirmationCodesUserService(
    userConfirmationCodesRepository
  )

  const userForgotConfirmUseCase = new UserForgotConfirmUseCase(
    usersRepository,
    jwtProvider,
    confirmationCodesUserService
  )

  const userForgotConfirmController = new UserForgotConfirmController(userForgotConfirmUseCase)

  return userForgotConfirmController
}
