import { Controller } from '@backend/shared/application'
import {
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
} from '@backend/shared/database'
import { makeJwtProvider, makeHashProvider, makeStorageProvider } from '@backend/shared/providers'

import { ForgotPsychologistPasswordUseCase } from '../../domain'
import { AuthenticationTokensPsychologistService } from '../../domain/services'
import { PrismaPsychologistsRepository } from '../../infra'
import { ForgotPsychologistPasswordController } from '../controllers'

export function makeForgotPsychologistPasswordController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)

  const jwtProvider = makeJwtProvider()
  const hashProvider = makeHashProvider()
  const storageProvider = makeStorageProvider()

  const authenticationTokensPsychologistService = new AuthenticationTokensPsychologistService(
    jwtProvider
  )

  const forgotPsychologistPasswordUseCase = new ForgotPsychologistPasswordUseCase(
    psychologistsRepository,
    jwtProvider,
    hashProvider,
    storageProvider,
    authenticationTokensPsychologistService
  )

  const forgotPsychologistPasswordController = new ForgotPsychologistPasswordController(
    forgotPsychologistPasswordUseCase
  )

  return forgotPsychologistPasswordController
}
