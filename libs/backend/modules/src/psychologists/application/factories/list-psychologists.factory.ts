import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import { makeStorageProvider } from '@backend/shared/providers'

import { ListPsychologistsUseCase } from '../../domain'
import {
  PrismaPsychologistReviewsRepository,
  PrismaPsychologistsRepository,
} from '../../infra/database/prisma/repositories'
import { ListPsychologistsController } from '../controllers'

export function makeListPsychologistsController(): Controller {
  const contextProvider = makeContextProvider()
  const storageProvider = makeStorageProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
  const reviewsRepository = new PrismaPsychologistReviewsRepository(clientManager, transactionScope)

  const listPsychologistsUseCase = new ListPsychologistsUseCase(
    psychologistsRepository,
    reviewsRepository,
    storageProvider
  )

  const listPsychologistsController = new ListPsychologistsController(listPsychologistsUseCase)

  return listPsychologistsController
}
