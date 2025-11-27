import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import { makeJwtProvider } from '@backend/shared/providers'

import { RefreshPsychologistTokenUseCase } from '../../domain'
import { AuthenticationTokensPsychologistService } from '../../domain/services'
import { PrismaPsychologistsRepository } from '../../infra/database/prisma/repositories'
import { RefreshPsychologistTokenController } from '../controllers'

export function makeRefreshPsychologistTokenController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
  const jwtProvider = makeJwtProvider()
  const authenticationTokensPsychologistService = new AuthenticationTokensPsychologistService(
    jwtProvider
  )

  const refreshPsychologistTokenUseCase = new RefreshPsychologistTokenUseCase(
    psychologistsRepository,
    jwtProvider,
    authenticationTokensPsychologistService
  )

  return new RefreshPsychologistTokenController(refreshPsychologistTokenUseCase)
}
