import { HttpRequest } from '@backend/shared/application'
import { ConsultationSlotUnavailableError, NotFoundError } from '@backend/shared/errors'
import { FakeQueueProvider } from '@backend/shared/providers'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { PsychologistsRepositoryInterface } from '../../../../psychologists/domain/contracts/database/repositories'
import { createFakePsychologist } from '../../../../psychologists/domain/entities'
import { createFakePsychologistAvailability } from '../../../../psychologists/domain/entities'
import { InMemoryPsychologistsRepository } from '../../../../psychologists/infra/database/in-memory'
import { UsersRepositoryInterface } from '../../../../users/domain/contracts/database/repositories'
import { createFakeUser } from '../../../../users/domain/entities'
import { InMemoryUsersRepository } from '../../../../users/infra/database/in-memory'
import { createFakeWallet } from '../../../../wallets/domain/entities'
import { InMemoryWalletsRepository } from '../../../../wallets/infra/database/in-memory'
import { InMemoryWalletTransactionsRepository } from '../../../../wallets/infra/database/in-memory'
import { ConsultationsRepositoryInterface } from '../../../domain/contracts/database/repositories'
import { ScheduleConsultationUseCase } from '../../../domain/use-cases/schedule-consultation'
import { InMemoryConsultationsRepository } from '../../../infra/database/in-memory'
import { ScheduleConsultationController } from './schedule-consultation.controller'

describe('Controller - ScheduleConsultation', () => {
  let consultationsRepository: ConsultationsRepositoryInterface
  let psychologistsRepository: PsychologistsRepositoryInterface
  let usersRepository: UsersRepositoryInterface
  let walletTransactionsRepository: InMemoryWalletTransactionsRepository
  let walletsRepository: InMemoryWalletsRepository
  let queueProvider: FakeQueueProvider
  let controller: ScheduleConsultationController

  beforeEach(async () => {
    consultationsRepository = new InMemoryConsultationsRepository()
    psychologistsRepository = new InMemoryPsychologistsRepository()
    usersRepository = new InMemoryUsersRepository()
    walletTransactionsRepository = new InMemoryWalletTransactionsRepository()
    walletsRepository = new InMemoryWalletsRepository()
    queueProvider = new FakeQueueProvider()

    const useCase = new ScheduleConsultationUseCase(
      consultationsRepository,
      psychologistsRepository,
      usersRepository,
      walletTransactionsRepository,
      walletsRepository,
      queueProvider
    )

    controller = new ScheduleConsultationController(useCase)
  })

  test('Deve obter sucesso ao receber dados válidos', async () => {
    const user = createFakeUser()
    const psychologist = createFakePsychologist({
      availabilities: [
        createFakePsychologistAvailability({ weekDay: 'monday', timeSlots: ['09:00'] }),
      ],
    })

    await usersRepository.save(user)
    await psychologistsRepository.save(psychologist)
    await walletsRepository.save(createFakeWallet({ id: user.walletId }))

    const request: HttpRequest = {
      user: { id: user.id },
      body: {
        psychologistId: psychologist.id.value,
        date: '2025-02-03', // monday
        timeSlot: '09:00',
      },
    }

    const response = await controller.handle(request)

    expect(response.statusCode).toBe(200)
    const data = response.data as any
    expect(data.consultation?.psychologistId).toBe(psychologist.id.value)
  })

  test('Deve retornar erro ao receber timezoneOffsetMinutes inválido', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const request: HttpRequest = {
      user: { id: user.id },
      body: {
        psychologistId: createFakePsychologist().id.value,
        date: '2025-02-03',
        timeSlot: '09:00',
        timezoneOffsetMinutes: 'invalid',
      },
    }

    const response = await controller.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber psychologistId inválido', async () => {
    const request: HttpRequest = {
      user: { id: createFakeUser().id },
      body: {
        psychologistId: 'invalid',
        date: '2025-02-03',
        timeSlot: '09:00',
      },
    }

    const response = await controller.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber data inválida', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const request: HttpRequest = {
      user: { id: user.id },
      body: {
        psychologistId: createFakePsychologist().id.value,
        date: 'invalid-date',
        timeSlot: '09:00',
      },
    }

    const response = await controller.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const request: HttpRequest = {
      user: { id: user.id },
      body: {
        psychologistId: '8b83c2b0-6b05-45da-9a92-54c5fdfd7d2e',
        date: '2025-02-03',
        timeSlot: '09:00',
      },
    }

    const response = await controller.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber horário indisponível', async () => {
    const user = createFakeUser()
    const psychologist = createFakePsychologist({
      availabilities: [
        createFakePsychologistAvailability({ weekDay: 'monday', timeSlots: ['10:00'] }),
      ],
    })

    await usersRepository.save(user)
    await psychologistsRepository.save(psychologist)
    await walletsRepository.save(createFakeWallet({ id: user.walletId }))

    const request: HttpRequest = {
      user: { id: user.id },
      body: {
        psychologistId: psychologist.id.value,
        date: '2025-02-03',
        timeSlot: '09:00',
      },
    }

    const response = await controller.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(ConsultationSlotUnavailableError)
  })
})
