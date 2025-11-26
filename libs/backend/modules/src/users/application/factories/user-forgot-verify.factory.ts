import { Controller } from '@backend/shared/application'
import {
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
} from '@backend/shared/database'
import { makeQueueProvider } from '@backend/shared/providers'

import { UserForgotVerifyUseCase } from '../../domain'
import { ConfirmationCodesUserService } from '../../domain/services'
import {
  PrismaUserConfirmationCodes,
  PrismaUsersRepository,
} from '../../infra/database/prisma/repositories'
import { UserForgotVerifyController } from '../controllers'

export function makeUserForgotVerifyController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
  const userConfirmationCodesRepository = new PrismaUserConfirmationCodes()

  const queueProvider = makeQueueProvider()

  const confirmationCodesUserService = new ConfirmationCodesUserService(
    userConfirmationCodesRepository
  )

  const userForgotVerifyUseCase = new UserForgotVerifyUseCase(
    usersRepository,
    userConfirmationCodesRepository,
    queueProvider,
    confirmationCodesUserService
  )

  const userForgotVerifyController = new UserForgotVerifyController(userForgotVerifyUseCase)

  return userForgotVerifyController
}
