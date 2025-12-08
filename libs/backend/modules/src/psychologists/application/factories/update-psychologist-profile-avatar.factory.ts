import { Controller } from '@backend/shared/application'
import { prisma, PrismaClientManager, PrismaTransactionScope } from '@backend/shared/database'
import {
  makeContextProvider,
  makeStorageProvider,
  makeImageManipulationProvider,
} from '@backend/shared/providers'

import { UpdatePsychologistProfileAvatarUseCase } from '../../domain'
import { PrismaPsychologistsRepository } from '../../infra'
import { UpdatePsychologistProfileAvatarController } from '../controllers'

export function makeUpdatePsychologistProfileAvatarController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)

  const storageProvider = makeStorageProvider()
  const imageManipulationProvider = makeImageManipulationProvider()

  const updatePsychologistProfileAvatarUseCase = new UpdatePsychologistProfileAvatarUseCase(
    psychologistsRepository,
    storageProvider,
    imageManipulationProvider
  )

  const updatePsychologistProfileAvatarController = new UpdatePsychologistProfileAvatarController(
    updatePsychologistProfileAvatarUseCase
  )

  return updatePsychologistProfileAvatarController
}
