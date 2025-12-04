import { Controller } from '@backend/shared/application'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'

import { ScheduleConsultationUseCase } from '../../domain/use-cases/schedule-consultation'
import { PrismaConsultationsRepository } from '../../infra/database/prisma/repositories/prisma-consultations.repository'
import { PrismaPsychologistsRepository } from '../../../psychologists/infra/database/prisma/repositories'
import { PrismaUsersRepository } from '../../../users/infra/database/prisma/repositories'
import { ScheduleConsultationController } from '../controllers/schedule-consultation'

export function makeScheduleConsultationController(): Controller {
  const contextProvider = makeContextProvider()
  const clientManager = new PrismaClientManager(prisma, contextProvider)
  const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

  const consultationsRepository = new PrismaConsultationsRepository(clientManager, transactionScope)
  const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
  const usersRepository = new PrismaUsersRepository(clientManager, transactionScope)

  const scheduleConsultationUseCase = new ScheduleConsultationUseCase(
    consultationsRepository,
    psychologistsRepository,
    usersRepository
  )

  return new ScheduleConsultationController(scheduleConsultationUseCase)
}
