import { HttpRequest } from '@backend/shared/application'
import { ConsultationSlotUnavailableError, NotFoundError } from '@backend/shared/errors'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  ConsultationsRepositoryInterface,
  InMemoryConsultationsRepository,
  InMemoryPsychologistsRepository,
  InMemoryUsersRepository,
  PsychologistsRepositoryInterface,
  ScheduleConsultationUseCase,
  UsersRepositoryInterface,
  createFakePsychologist,
  createFakePsychologistAvailability,
  createFakeUser,
} from '@backend/modules'
import { ScheduleConsultationController } from './schedule-consultation.controller'

describe('Controller - ScheduleConsultation', () => {
  let consultationsRepository: ConsultationsRepositoryInterface
  let psychologistsRepository: PsychologistsRepositoryInterface
  let usersRepository: UsersRepositoryInterface
  let controller: ScheduleConsultationController

  beforeEach(() => {
    consultationsRepository = new InMemoryConsultationsRepository()
    psychologistsRepository = new InMemoryPsychologistsRepository()
    usersRepository = new InMemoryUsersRepository()

    const useCase = new ScheduleConsultationUseCase(
      consultationsRepository,
      psychologistsRepository,
      usersRepository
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
