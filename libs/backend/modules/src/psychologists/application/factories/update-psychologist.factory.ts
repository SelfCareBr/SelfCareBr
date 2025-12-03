import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import { makeImageManipulationProvider, makeStorageProvider } from '@backend/shared/providers'

import { UpdatePsychologistUseCase } from '../../domain/use-cases/update-psychologist'
import { PrismaPsychologistsRepository } from '../../infra/database/prisma/repositories'
import { UpdatePsychologistController } from '../controllers/update-psychologist'

export function makeUpdatePsychologistController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)

  const storageProvider = makeStorageProvider()
  const imageManipulationProvider = makeImageManipulationProvider()

  const updatePsychologistUseCase = new UpdatePsychologistUseCase(
    psychologistsRepository,
    storageProvider,
    imageManipulationProvider
  )

  return new UpdatePsychologistController(updatePsychologistUseCase)
}
