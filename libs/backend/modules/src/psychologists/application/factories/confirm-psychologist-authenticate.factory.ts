import { Controller } from '@backend/shared/application'
import {
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
} from '@backend/shared/database'
import { makeStorageProvider, makeJwtProvider } from '@backend/shared/providers'

import { PrismaWalletsRepository } from '../../../wallets/infra/database/prisma/repositories'
import { AuthenticationTokensPsychologistService } from '../../domain/services/authentication-tokens-psychologist'
import { ConfirmPsychologistAuthenticateUseCase } from '../../domain/use-cases/confirm-psychologist-authenticate'
import {
  PrismaPsychologistConfirmationCodes,
  PrismaPsychologistsRepository,
} from '../../infra/database/prisma/repositories'
import { ConfirmPsychologistAuthenticateController } from '../controllers/confirm-psychologist-authenticate'

export function makeConfirmPsychologistAuthenticateController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)
  const storageProvider = makeStorageProvider()
  const jwtProvider = makeJwtProvider()

  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
  const psychologistConfirmationCodesRepository = new PrismaPsychologistConfirmationCodes()
  const walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)

  const authenticationTokensPsychologistService = new AuthenticationTokensPsychologistService(
    jwtProvider
  )

  const confirmPsychologistAuthenticateUseCase = new ConfirmPsychologistAuthenticateUseCase(
    psychologistsRepository,
    psychologistConfirmationCodesRepository,
    storageProvider,
    walletsRepository,
    authenticationTokensPsychologistService
  )

  const confirmPsychologistAuthenticateController = new ConfirmPsychologistAuthenticateController(
    confirmPsychologistAuthenticateUseCase
  )

  return confirmPsychologistAuthenticateController
}
