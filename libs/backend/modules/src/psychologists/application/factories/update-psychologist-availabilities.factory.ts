import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'

import { UpdatePsychologistAvailabilitiesUseCase } from '../../domain/use-cases/update-psychologist-availabilities'
import { PrismaPsychologistsRepository } from '../../infra/database/prisma/repositories'
import { UpdatePsychologistAvailabilitiesController } from '../controllers/update-psychologist-availabilities'

export function makeUpdatePsychologistAvailabilitiesController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)

  const updatePsychologistAvailabilitiesUseCase = new UpdatePsychologistAvailabilitiesUseCase(
    psychologistsRepository
  )

  return new UpdatePsychologistAvailabilitiesController(updatePsychologistAvailabilitiesUseCase)
}
