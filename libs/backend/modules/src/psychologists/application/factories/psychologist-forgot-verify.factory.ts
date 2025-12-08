import { Controller } from '@backend/shared/application'
import {
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
} from '@backend/shared/database'
import { makeQueueProvider } from '@backend/shared/providers'

import { PsychologistForgotVerifyUseCase } from '../../domain'
import { ConfirmationCodesPsychologistService } from '../../domain/services'
import {
  PrismaPsychologistConfirmationCodes,
  PrismaPsychologistsRepository,
} from '../../infra/database/prisma/repositories'
import { PsychologistForgotVerifyController } from '../controllers'

export function makePsychologistForgotVerifyController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
  const psychologistConfirmationCodesRepository = new PrismaPsychologistConfirmationCodes()

  const queueProvider = makeQueueProvider()

  const confirmationCodesPsychologistService = new ConfirmationCodesPsychologistService(
    psychologistConfirmationCodesRepository
  )

  const psychologistForgotVerifyUseCase = new PsychologistForgotVerifyUseCase(
    psychologistsRepository,
    psychologistConfirmationCodesRepository,
    queueProvider,
    confirmationCodesPsychologistService
  )

  const psychologistForgotVerifyController = new PsychologistForgotVerifyController(
    psychologistForgotVerifyUseCase
  )

  return psychologistForgotVerifyController
}
