import { Controller } from '@backend/shared/application'
import {
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
} from '@backend/shared/database'
import { makeHashProvider, makeQueueProvider } from '@backend/shared/providers'

import { CreatePsychologistAuthenticateUseCase } from '../../domain/use-cases/create-psychologist-authenticate'
import {
  PrismaPsychologistConfirmationCodes,
  PrismaPsychologistsRepository,
} from '../../infra/database/prisma/repositories'
import { CreatePsychologistAuthenticateController } from '../controllers/create-psychologist-authenticate'

export function makeCreatePsychologistAuthenticateController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)
  const queueProvider = makeQueueProvider()

  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
  const psychologistConfirmationCodesRepository = new PrismaPsychologistConfirmationCodes()

  const hashProvider = makeHashProvider()

  const createPsychologistAuthenticateUseCase = new CreatePsychologistAuthenticateUseCase(
    psychologistsRepository,
    psychologistConfirmationCodesRepository,
    hashProvider,
    queueProvider
  )

  const createPsychologistAuthenticateController = new CreatePsychologistAuthenticateController(
    createPsychologistAuthenticateUseCase
  )

  return createPsychologistAuthenticateController
}
