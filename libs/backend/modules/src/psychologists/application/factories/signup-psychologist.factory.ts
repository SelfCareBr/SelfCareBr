import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import {
  makeHashProvider,
  makeImageManipulationProvider,
  makeStorageProvider,
} from '@backend/shared/providers'

import { PrismaWalletsRepository } from '../../../wallets/infra/database/prisma/repositories'
import { SignupPsychologistUseCase } from '../../domain/use-cases/signup-psychologist'
import { PrismaPsychologistsRepository } from '../../infra/database/prisma/repositories'
import { SignupPsychologistController } from '../controllers/signup-psychologist'

export function makeSignupPsychologistController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
  const walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)

  const hashProvider = makeHashProvider()
  const storageProvider = makeStorageProvider()
  const imageManipulationProvider = makeImageManipulationProvider()

  const signupPsychologistUseCase = new SignupPsychologistUseCase(
    psychologistsRepository,
    walletsRepository,
    hashProvider,
    storageProvider,
    imageManipulationProvider
  )

  const signupPsychologistController = new SignupPsychologistController(signupPsychologistUseCase)

  return signupPsychologistController
}
