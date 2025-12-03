import { Controller } from '@backend/shared/application'
import {
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
} from '@backend/shared/database'
import { makeJwtProvider } from '@backend/shared/providers'

import { PsychologistForgotConfirmUseCase } from '../../domain'
import { ConfirmationCodesPsychologistService } from '../../domain/services'
import {
  PrismaPsychologistsRepository,
  PrismaPsychologistConfirmationCodes,
} from '../../infra/database/prisma/repositories'
import { PsychologistForgotConfirmController } from '../controllers'

export function makePsychologistForgotConfirmController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
  const psychologistConfirmationCodesRepository = new PrismaPsychologistConfirmationCodes()

  const jwtProvider = makeJwtProvider()

  const confirmationCodesPsychologistService = new ConfirmationCodesPsychologistService(
    psychologistConfirmationCodesRepository
  )

  const psychologistForgotConfirmUseCase = new PsychologistForgotConfirmUseCase(
    psychologistsRepository,
    jwtProvider,
    confirmationCodesPsychologistService
  )

  const psychologistForgotConfirmController = new PsychologistForgotConfirmController(
    psychologistForgotConfirmUseCase
  )

  return psychologistForgotConfirmController
}
