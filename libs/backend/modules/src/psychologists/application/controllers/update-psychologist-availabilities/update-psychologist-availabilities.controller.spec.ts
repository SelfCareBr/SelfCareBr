import { HttpRequest } from '@backend/shared/application'
import { InvalidArrayError, NotFoundError } from '@backend/shared/errors'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { PsychologistsRepositoryInterface, createFakePsychologist } from '../../../domain'
import { UpdatePsychologistAvailabilitiesUseCase } from '../../../domain/use-cases/update-psychologist-availabilities'
import { InMemoryPsychologistsRepository } from '../../../infra/database/in-memory'
import { UpdatePsychologistAvailabilitiesController } from './update-psychologist-availabilities.controller'

describe('Controller - UpdatePsychologistAvailabilities', () => {
  let psychologistsRepository: PsychologistsRepositoryInterface
  let updatePsychologistAvailabilitiesController: UpdatePsychologistAvailabilitiesController

  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()

    const updatePsychologistAvailabilitiesUseCase = new UpdatePsychologistAvailabilitiesUseCase(
      psychologistsRepository
    )

    updatePsychologistAvailabilitiesController = new UpdatePsychologistAvailabilitiesController(
      updatePsychologistAvailabilitiesUseCase
    )
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const request: HttpRequest = {
      params: {
        psychologistId: psychologist.id.value,
      },
      body: {
        availabilities: [{ weekDay: 'monday', timeSlots: ['09:00', '10:00'] }],
      },
    }

    const response = await updatePsychologistAvailabilitiesController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const request: HttpRequest = {
      params: {
        psychologistId: 'f46fa69d-95be-4ec5-9819-a94de6bafafa',
      },
      body: {
        availabilities: [{ weekDay: 'monday', timeSlots: ['09:00', '10:00'] }],
      },
    }

    const response = await updatePsychologistAvailabilitiesController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber um psychologistId inválido', async () => {
    const request: HttpRequest = {
      params: {
        psychologistId: 'invalid',
      },
      body: {
        availabilities: [{ weekDay: 'monday', timeSlots: ['09:00', '10:00'] }],
      },
    }

    const response = await updatePsychologistAvailabilitiesController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber horários inválidos', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const request: HttpRequest = {
      params: {
        psychologistId: psychologist.id.value,
      },
      body: {
        availabilities: [{ weekDay: 'monday', timeSlots: ['invalid'] }],
      },
    }

    const response = await updatePsychologistAvailabilitiesController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber availabilities em formato inválido', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const request: HttpRequest = {
      params: {
        psychologistId: psychologist.id.value,
      },
      body: {
        availabilities: 'invalid',
      },
    }

    const response = await updatePsychologistAvailabilitiesController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(InvalidArrayError)
  })
})
