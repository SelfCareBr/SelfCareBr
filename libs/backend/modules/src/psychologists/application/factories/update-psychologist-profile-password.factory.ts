import { Controller } from '@backend/shared/application'
import {
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
} from '@backend/shared/database'
import { makeHashProvider } from '@backend/shared/providers'

import { UpdatePsychologistProfilePasswordUseCase } from '../../domain/use-cases/update-psychologist-profile-password'
import { PrismaPsychologistsRepository } from '../../infra'
import { UpdatePsychologistProfilePasswordController } from '../controllers'

export function makeUpdatePsychologistProfilePasswordController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)

  const hashProvider = makeHashProvider()

  const updatePsychologistProfilePasswordUseCase = new UpdatePsychologistProfilePasswordUseCase(
    psychologistsRepository,
    hashProvider
  )

  const updatePsychologistProfilePasswordController =
    new UpdatePsychologistProfilePasswordController(updatePsychologistProfilePasswordUseCase)

  return updatePsychologistProfilePasswordController
}
