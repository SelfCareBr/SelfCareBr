import { Controller } from '@backend/shared/application'
import { prisma, PrismaClientManager, PrismaTransactionScope } from '@backend/shared/database'
import {
  makeContextProvider,
  makeStorageProvider,
  makeImageManipulationProvider,
} from '@backend/shared/providers'

import { UpdateUserProfileAvatarUseCase } from '../../domain'
import { PrismaUsersRepository } from '../../infra'
import { UpdateUserProfileAvatarController } from '../controllers'

export function makeUpdateUserProfileAvatarController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)

  const storageProvider = makeStorageProvider()
  const imageManipulationProvider = makeImageManipulationProvider()

  const updateUserProfileAvatarUseCase = new UpdateUserProfileAvatarUseCase(
    usersRepository,
    storageProvider,
    imageManipulationProvider
  )

  const updateUserProfileAvatarController = new UpdateUserProfileAvatarController(
    updateUserProfileAvatarUseCase
  )

  return updateUserProfileAvatarController
}
