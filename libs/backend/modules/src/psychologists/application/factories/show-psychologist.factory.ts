import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import { makeStorageProvider } from '@backend/shared/providers'

import { ShowPsychologistUseCase } from '../../domain'
import { PrismaPsychologistsRepository } from '../../infra/database/prisma/repositories'
import { ShowPsychologistController } from '../controllers'

export function makeShowPsychologistController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)

  const storageProvider = makeStorageProvider()

  const showPsychologistUseCase = new ShowPsychologistUseCase(
    psychologistsRepository,
    storageProvider
  )

  const showPsychologistController = new ShowPsychologistController(showPsychologistUseCase)

  return showPsychologistController
}
