import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'

import { PrismaConsultationsRepository } from '../../../consultations/infra/database/prisma/repositories'
import { CreatePsychologistReviewUseCase } from '../../domain/use-cases'
import {
  PrismaPsychologistReviewsRepository,
  PrismaPsychologistsRepository,
} from '../../infra/database/prisma/repositories'
import { CreatePsychologistReviewController } from '../controllers/create-review'

export function makeCreatePsychologistReviewController() {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
  const consultationsRepository = new PrismaConsultationsRepository(clientManager, transactionScope)
  const reviewsRepository = new PrismaPsychologistReviewsRepository(clientManager, transactionScope)

  const useCase = new CreatePsychologistReviewUseCase(
    psychologistsRepository,
    consultationsRepository,
    reviewsRepository
  )

  return new CreatePsychologistReviewController(useCase)
}
