import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import {
  makeHashProvider,
  makeImageManipulationProvider,
  makeStorageProvider,
} from '@backend/shared/providers'

import { CreatePsychologistUseCase } from '../../domain/use-cases/create-psychologist'
import { PrismaPsychologistsRepository } from '../../infra/database/prisma/repositories'
import { CreatePsychologistController } from '../controllers/create-psychologist'

export function makeCreatePsychologistController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)

  const hashProvider = makeHashProvider()
  const storageProvider = makeStorageProvider()
  const imageManipulationProvider = makeImageManipulationProvider()

  const createPsychologistUseCase = new CreatePsychologistUseCase(
    psychologistsRepository,
    hashProvider,
    storageProvider,
    imageManipulationProvider
  )

  const createPsychologistController = new CreatePsychologistController(createPsychologistUseCase)

  return createPsychologistController
}
