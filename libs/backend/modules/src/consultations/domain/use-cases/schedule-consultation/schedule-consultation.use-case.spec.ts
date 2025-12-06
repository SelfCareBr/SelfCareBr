import {
  ConsultationAlreadyBookedError,
  ConsultationSlotUnavailableError,
  NotFoundError,
} from '@backend/shared/errors'
import { FakeQueueProvider } from '@backend/shared/providers'
import { ConsultationStatusTypes, Time, Uuid } from '@backend/shared/value-objects'

import {
  createFakePsychologist,
  createFakePsychologistAvailability,
} from '../../../../psychologists/domain/entities'
import { InMemoryPsychologistsRepository } from '../../../../psychologists/infra/database/in-memory'
import { createFakeUser } from '../../../../users/domain/entities'
import { InMemoryUsersRepository } from '../../../../users/infra/database/in-memory'
import { createFakeWallet } from '../../../../wallets/domain/entities'
import { InMemoryWalletsRepository } from '../../../../wallets/infra/database/in-memory'
import { InMemoryWalletTransactionsRepository } from '../../../../wallets/infra/database/in-memory'
import { InMemoryConsultationsRepository } from '../../../infra/database/in-memory'
import { createFakeConsultation } from '../../entities'
import { ScheduleConsultationUseCase } from './schedule-consultation.use-case'

describe('UseCase - ScheduleConsultationUseCase', () => {
  let consultationsRepository: InMemoryConsultationsRepository
  let psychologistsRepository: InMemoryPsychologistsRepository
  let usersRepository: InMemoryUsersRepository
  let walletTransactionsRepository: InMemoryWalletTransactionsRepository
  let walletsRepository: InMemoryWalletsRepository
  let queueProvider: FakeQueueProvider
  let scheduleConsultationUseCase: ScheduleConsultationUseCase

  beforeEach(async () => {
    consultationsRepository = new InMemoryConsultationsRepository()
    psychologistsRepository = new InMemoryPsychologistsRepository()
    usersRepository = new InMemoryUsersRepository()
    walletTransactionsRepository = new InMemoryWalletTransactionsRepository()
    walletsRepository = new InMemoryWalletsRepository()
    queueProvider = new FakeQueueProvider()
    scheduleConsultationUseCase = new ScheduleConsultationUseCase(
      consultationsRepository,
      psychologistsRepository,
      usersRepository,
      walletTransactionsRepository,
      walletsRepository,
      queueProvider
    )
  })

  test('deve agendar consulta com sucesso', async () => {
    const user = createFakeUser()
    const psychologist = createFakePsychologist({
      availabilities: [
        createFakePsychologistAvailability({
          weekDay: 'monday',
          timeSlots: ['09:00'],
        }),
      ],
    })
    await usersRepository.save(user)
    await psychologistsRepository.save(psychologist)
    await walletsRepository.save(createFakeWallet({ id: user.walletId }))

    const date = new Date('2025-02-03T00:00:00Z') // monday
    const timeSlot = Time.create('09:00').value as Time

    const result = await scheduleConsultationUseCase.execute({
      userId: user.id,
      psychologistId: psychologist.id,
      date,
      timeSlot,
    })

    expect(result.isRight()).toBeTruthy()
    const success = result.value as { consultation: any }
    expect(success.consultation.userId).toEqual(user.id.value)
    expect(success.consultation.psychologistId).toEqual(psychologist.id.value)
    expect(success.consultation.status).toEqual(ConsultationStatusTypes.AWAITING_PAYMENT)
  })

  test('deve retornar erro se usuário não existir', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)
    await walletsRepository.save(createFakeWallet({ id: psychologist.walletId }))

    const result = await scheduleConsultationUseCase.execute({
      userId: Uuid.create('00000000-0000-0000-0000-000000000999').value as Uuid,
      psychologistId: psychologist.id,
      date: new Date('2025-02-03T00:00:00Z'),
      timeSlot: Time.create('09:00').value as Time,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(NotFoundError)
    expect(result.value).toBeInstanceOf(NotFoundError)
  })

  test('deve retornar erro se psicólogo não existir', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)
    await walletsRepository.save(createFakeWallet({ id: user.walletId }))

    const result = await scheduleConsultationUseCase.execute({
      userId: user.id,
      psychologistId: Uuid.create('00000000-0000-0000-0000-000000000998').value as Uuid,
      date: new Date('2025-02-03T00:00:00Z'),
      timeSlot: Time.create('09:00').value as Time,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(NotFoundError)
    expect(result.value).toBeInstanceOf(NotFoundError)
  })

  test('deve retornar erro se horário não estiver na disponibilidade', async () => {
    const user = createFakeUser()
    const psychologist = createFakePsychologist({
      availabilities: [
        createFakePsychologistAvailability({ weekDay: 'tuesday', timeSlots: ['10:00'] }),
      ],
    })
    await usersRepository.save(user)
    await psychologistsRepository.save(psychologist)
    await walletsRepository.save(createFakeWallet({ id: user.walletId }))

    const result = await scheduleConsultationUseCase.execute({
      userId: user.id,
      psychologistId: psychologist.id,
      date: new Date('2025-02-03T00:00:00Z'), // monday
      timeSlot: Time.create('09:00').value as Time,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ConsultationSlotUnavailableError)
  })

  test('deve retornar erro se horário já estiver agendado', async () => {
    const user = createFakeUser()
    const psychologist = createFakePsychologist({
      availabilities: [
        createFakePsychologistAvailability({ weekDay: 'monday', timeSlots: ['09:00'] }),
      ],
    })
    await usersRepository.save(user)
    await psychologistsRepository.save(psychologist)
    await walletsRepository.save(createFakeWallet({ id: user.walletId }))

    const scheduledAt = new Date('2025-02-03T09:00:00Z')
    const existingConsultation = createFakeConsultation({
      userId: user.id.value,
      psychologistId: psychologist.id.value,
      scheduledAt,
    })
    await consultationsRepository.save(existingConsultation)

    const result = await scheduleConsultationUseCase.execute({
      userId: user.id,
      psychologistId: psychologist.id,
      date: new Date('2025-02-03T00:00:00Z'),
      timeSlot: Time.create('09:00').value as Time,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ConsultationAlreadyBookedError)
  })

  test('deve criar apenas transação de transferência quando saldo do usuário cobre o valor', async () => {
    const user = createFakeUser()
    const psychologist = createFakePsychologist({
      pricePerSession: 500,
      availabilities: [
        createFakePsychologistAvailability({
          weekDay: 'monday',
          timeSlots: ['09:00'],
        }),
      ],
    })
    await usersRepository.save(user)
    await psychologistsRepository.save(psychologist)
    await walletsRepository.save(createFakeWallet({ id: user.walletId, balance: 800 }))

    const date = new Date('2025-02-03T00:00:00Z') // monday
    const timeSlot = Time.create('09:00').value as Time

    await scheduleConsultationUseCase.execute({
      userId: user.id,
      psychologistId: psychologist.id,
      date,
      timeSlot,
    })

    expect(walletTransactionsRepository.items).toHaveLength(1)
    expect(walletTransactionsRepository.items[0].type).toBe('transfer')
    expect(walletTransactionsRepository.items[0].amount).toBe(500)
    expect(walletTransactionsRepository.items[0].sourceWalletId).toBe(user.walletId)
    expect(walletTransactionsRepository.items[0].destinationWalletId).toBeDefined()
  })

  test('deve criar transferência e depósito quando saldo do usuário é parcial', async () => {
    const user = createFakeUser()
    const psychologist = createFakePsychologist({
      pricePerSession: 1000,
      availabilities: [
        createFakePsychologistAvailability({
          weekDay: 'monday',
          timeSlots: ['09:00'],
        }),
      ],
    })
    await usersRepository.save(user)
    await psychologistsRepository.save(psychologist)
    await walletsRepository.save(createFakeWallet({ id: user.walletId, balance: 400 }))

    const date = new Date('2025-02-03T00:00:00Z') // monday
    const timeSlot = Time.create('09:00').value as Time

    await scheduleConsultationUseCase.execute({
      userId: user.id,
      psychologistId: psychologist.id,
      date,
      timeSlot,
    })

    expect(walletTransactionsRepository.items).toHaveLength(2)
    const transfer = walletTransactionsRepository.items.find((t) => t.type === 'transfer')
    const deposit = walletTransactionsRepository.items.find((t) => t.type === 'deposit')

    expect(transfer?.amount).toBe(400)
    expect(deposit?.amount).toBe(600)
    expect(transfer?.sourceWalletId).toBe(user.walletId)
  })

  test('deve respeitar o fuso horário informado ao montar o horário da consulta', async () => {
    const user = createFakeUser()
    const psychologist = createFakePsychologist({
      availabilities: [
        createFakePsychologistAvailability({
          weekDay: 'monday',
          timeSlots: ['23:00'],
        }),
      ],
    })

    await usersRepository.save(user)
    await psychologistsRepository.save(psychologist)
    await walletsRepository.save(createFakeWallet({ id: user.walletId }))

    const result = await scheduleConsultationUseCase.execute({
      userId: user.id,
      psychologistId: psychologist.id,
      date: new Date('2025-02-03T00:00:00Z'), // monday
      timeSlot: Time.create('23:00').value as Time,
      timezoneOffsetMinutes: 180, // UTC-3 (Brasil)
    })

    expect(result.isRight()).toBeTruthy()
    const saved = (await consultationsRepository.findManyByUser(user.id))[0]
    expect(saved?.scheduledAt.toISOString()).toBe('2025-02-04T02:00:00.000Z')
  })
})
