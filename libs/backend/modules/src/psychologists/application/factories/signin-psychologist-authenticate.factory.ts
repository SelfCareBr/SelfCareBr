import { Controller } from '@backend/shared/application'
import {
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
} from '@backend/shared/database'
import { makeHashProvider, makeQueueProvider } from '@backend/shared/providers'

import { SigninPsychologistAuthenticateUseCase } from '../../domain/use-cases/signin-psychologist-authenticate'
import {
  PrismaPsychologistConfirmationCodes,
  PrismaPsychologistsRepository,
} from '../../infra/database/prisma/repositories'
import { SigninPsychologistAuthenticateController } from '../controllers/signin-psychologist-authenticate'

export function makeSigninPsychologistAuthenticateController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)
  const queueProvider = makeQueueProvider()

  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
  const psychologistConfirmationCodesRepository = new PrismaPsychologistConfirmationCodes()

  const hashProvider = makeHashProvider()

  const signinPsychologistAuthenticateUseCase = new SigninPsychologistAuthenticateUseCase(
    psychologistsRepository,
    psychologistConfirmationCodesRepository,
    hashProvider,
    queueProvider
  )

  const signinPsychologistAuthenticateController = new SigninPsychologistAuthenticateController(
    signinPsychologistAuthenticateUseCase
  )

  return signinPsychologistAuthenticateController
}
