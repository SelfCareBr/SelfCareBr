import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'

import { GetConsultationCallLinkUseCase } from '../../domain/use-cases/get-consultation-call-link'
import { PrismaConsultationsRepository } from '../../infra/database/prisma/repositories'
import { GetConsultationCallLinkController } from '../controllers/get-consultation-call-link'

export function makeGetConsultationCallLinkController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const consultationsRepository = new PrismaConsultationsRepository(clientManager, transactionScope)

  const useCase = new GetConsultationCallLinkUseCase(consultationsRepository)

  return new GetConsultationCallLinkController(useCase)
}
