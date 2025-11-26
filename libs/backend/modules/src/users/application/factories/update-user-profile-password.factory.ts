import { Controller } from '@backend/shared/application'
import {
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
} from '@backend/shared/database'
import { makeHashProvider } from '@backend/shared/providers'

import { UpdateUserProfilePasswordUseCase } from '../../domain/use-cases/update-user-profile-password'
import { PrismaUsersRepository } from '../../infra'
import { UpdateUserProfilePasswordController } from '../controllers'

export function makeUpdateUserProfilePasswordController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)

  const hashProvider = makeHashProvider()

  const updateUserProfilePasswordUseCase = new UpdateUserProfilePasswordUseCase(
    usersRepository,
    hashProvider
  )

  const updateUserProfilePasswordController = new UpdateUserProfilePasswordController(
    updateUserProfilePasswordUseCase
  )

  return updateUserProfilePasswordController
}
