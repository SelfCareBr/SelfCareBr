import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'

import { CancelConsultationUseCase } from '../../domain/use-cases/cancel-consultation'
import { PrismaConsultationsRepository } from '../../infra/database/prisma/repositories/prisma-consultations.repository'
import { CancelConsultationController } from '../controllers/cancel-consultation'

export function makeCancelConsultationController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const consultationsRepository = new PrismaConsultationsRepository(clientManager, transactionScope)

  const useCase = new CancelConsultationUseCase(consultationsRepository)

  return new CancelConsultationController(useCase)
}
