import { HttpRequest } from '@backend/shared/application'
import { NotFoundError } from '@backend/shared/errors'
import {
  FakeImageManipulationProvider,
  FakeStorageProvider,
  ImageManipulationProviderInterface,
  StorageProviderInterface,
} from '@backend/shared/providers'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { createFakePsychologist } from '../../../domain'
import { PsychologistsRepositoryInterface } from '../../../domain'
import { UpdatePsychologistUseCase } from '../../../domain/use-cases/update-psychologist'
import { InMemoryPsychologistsRepository } from '../../../infra/database/in-memory'
import { UpdatePsychologistController } from './update-psychologist.controller'

let updatePsychologistController: UpdatePsychologistController
let psychologistsRepository: PsychologistsRepositoryInterface
let storageProvider: StorageProviderInterface
let imageManipulationProvider: ImageManipulationProviderInterface

describe('Controller - UpdatePsychologist', () => {
  beforeEach(() => {
    storageProvider = new FakeStorageProvider()
    imageManipulationProvider = new FakeImageManipulationProvider()
    psychologistsRepository = new InMemoryPsychologistsRepository()

    const updatePsychologistUseCase = new UpdatePsychologistUseCase(
      psychologistsRepository,
      storageProvider,
      imageManipulationProvider
    )

    updatePsychologistController = new UpdatePsychologistController(updatePsychologistUseCase)
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const request: HttpRequest = {
      body: {
        name: 'John Doe',
        crp: '06/12345',
        phone: '5537988888888',
        email: 'valid@mail.com',
        pricePerSession: 1000,
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      params: {
        psychologistId: psychologist.id.value,
      },
    }

    const response = await updatePsychologistController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const psychologist = createFakePsychologist()

    const request: HttpRequest = {
      body: {
        name: 'John Doe',
        crp: '06/12345',
        phone: '5537988888888',
        email: 'valid@mail.com',
        pricePerSession: 1000,
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      params: {
        psychologistId: psychologist.id.value,
      },
    }

    const response = await updatePsychologistController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber um name inválido', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const request: HttpRequest = {
      body: {
        name: 'inval1d',
        crp: '06/12345',
        phone: '5537988888888',
        email: 'valid@mail.com',
        pricePerSession: 1000,
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      params: {
        psychologistId: psychologist.id.value,
      },
    }

    const response = await updatePsychologistController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um crp inválido', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const request: HttpRequest = {
      body: {
        name: 'John Doe',
        crp: 'invalid',
        phone: '5537988888888',
        email: 'valid@mail.com',
        pricePerSession: 1000,
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      params: {
        psychologistId: psychologist.id.value,
      },
    }

    const response = await updatePsychologistController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um telefone inválido', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const request: HttpRequest = {
      body: {
        name: 'John Doe',
        crp: '06/12345',
        phone: 'invalid',
        email: 'valid@mail.com',
        pricePerSession: 1000,
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      params: {
        psychologistId: psychologist.id.value,
      },
    }

    const response = await updatePsychologistController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um email inválido', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const request: HttpRequest = {
      body: {
        name: 'John Doe',
        crp: '06/12345',
        phone: '5537988888888',
        email: 'invalid',
        pricePerSession: 1000,
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      params: {
        psychologistId: psychologist.id.value,
      },
    }

    const response = await updatePsychologistController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um filename inválido', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const request: HttpRequest = {
      body: {
        name: 'John Doe',
        crp: '06/12345',
        phone: '5537988888888',
        email: 'valid@mail.com',
        pricePerSession: 1000,
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample/image.jpeg',
      },
      params: {
        psychologistId: psychologist.id.value,
      },
    }

    const response = await updatePsychologistController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
