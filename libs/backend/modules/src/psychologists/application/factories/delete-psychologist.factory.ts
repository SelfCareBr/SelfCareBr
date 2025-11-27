import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'

import { DeletePsychologistUseCase } from '../../domain/use-cases/delete-psychologist'
import { PrismaPsychologistsRepository } from '../../infra/database/prisma/repositories'
import { DeletePsychologistController } from '../controllers/delete-psychologist'

export function makeDeletePsychologistController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)

  const deletePsychologistUseCase = new DeletePsychologistUseCase(psychologistsRepository)

  return new DeletePsychologistController(deletePsychologistUseCase)
}
