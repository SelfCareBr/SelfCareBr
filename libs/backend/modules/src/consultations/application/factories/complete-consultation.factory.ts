import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'

import { CompleteConsultationUseCase } from '../../domain/use-cases/complete-consultation'
import { PrismaConsultationsRepository } from '../../infra/database/prisma/repositories/prisma-consultations.repository'
import { CompleteConsultationController } from '../controllers/complete-consultation'

export function makeCompleteConsultationController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const consultationsRepository = new PrismaConsultationsRepository(clientManager, transactionScope)

  const useCase = new CompleteConsultationUseCase(consultationsRepository)

  return new CompleteConsultationController(useCase)
}
