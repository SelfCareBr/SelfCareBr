import { HttpRequest } from '@backend/shared/application'
import { AlreadyExistsError } from '@backend/shared/errors'
import {
  FakeHashProvider,
  FakeImageManipulationProvider,
  FakeStorageProvider,
  HashProviderInterface,
  ImageManipulationProviderInterface,
  StorageProviderInterface,
} from '@backend/shared/providers'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { createFakePsychologist } from '../../../domain'
import { PsychologistsRepositoryInterface } from '../../../domain'
import { CreatePsychologistUseCase } from '../../../domain/use-cases/create-psychologist'
import { InMemoryPsychologistsRepository } from '../../../infra/database/in-memory'
import { CreatePsychologistController } from './create-psychologist.controller'

let createPsychologistController: CreatePsychologistController
let psychologistsRepository: PsychologistsRepositoryInterface
let hashProvider: HashProviderInterface
let storageProvider: StorageProviderInterface
let imageManipulationProvider: ImageManipulationProviderInterface

describe('Controller - CreatePsychologist', () => {
  beforeEach(() => {
    hashProvider = new FakeHashProvider()
    storageProvider = new FakeStorageProvider()
    imageManipulationProvider = new FakeImageManipulationProvider()
    psychologistsRepository = new InMemoryPsychologistsRepository()

    const createPsychologistUseCase = new CreatePsychologistUseCase(
      psychologistsRepository,
      hashProvider,
      storageProvider,
      imageManipulationProvider
    )

    createPsychologistController = new CreatePsychologistController(createPsychologistUseCase)
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const psychologist = createFakePsychologist()

    const request: HttpRequest = {
      body: {
        name: psychologist.name,
        crp: psychologist.crp,
        phone: psychologist.phone,
        email: psychologist.email,
        pricePerSession: 1000,
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await createPsychologistController.handle(request)

    expect(response.statusCode).toBe(201)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const request: HttpRequest = {
      body: {
        name: psychologist.name,
        crp: psychologist.crp,
        phone: psychologist.phone,
        email: psychologist.email,
        pricePerSession: 1000,
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await createPsychologistController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(AlreadyExistsError)
  })

  test('Deve obter erro ao receber um name inválido', async () => {
    const psychologist = createFakePsychologist()

    const request: HttpRequest = {
      body: {
        name: 'inval1d',
        crp: psychologist.crp,
        phone: psychologist.phone,
        email: psychologist.email,
        pricePerSession: 1000,
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await createPsychologistController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um crp inválido', async () => {
    const psychologist = createFakePsychologist()

    const request: HttpRequest = {
      body: {
        name: psychologist.name,
        crp: 'invalid',
        phone: psychologist.phone,
        email: psychologist.email,
        pricePerSession: 1000,
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await createPsychologistController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um phone inválido', async () => {
    const psychologist = createFakePsychologist()

    const request: HttpRequest = {
      body: {
        name: psychologist.name,
        crp: psychologist.crp,
        phone: 'invalid',
        email: psychologist.email,
        pricePerSession: 1000,
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await createPsychologistController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um email inválido', async () => {
    const psychologist = createFakePsychologist()

    const request: HttpRequest = {
      body: {
        name: psychologist.name,
        crp: psychologist.crp,
        phone: psychologist.phone,
        email: 'invalid',
        pricePerSession: 1000,
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await createPsychologistController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um filename inválido', async () => {
    const psychologist = createFakePsychologist()

    const request: HttpRequest = {
      body: {
        name: psychologist.name,
        crp: psychologist.crp,
        phone: psychologist.phone,
        email: psychologist.email,
        pricePerSession: 1000,
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'invalid/name',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await createPsychologistController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um rotation inválido', async () => {
    const psychologist = createFakePsychologist()

    const request: HttpRequest = {
      body: {
        name: psychologist.name,
        crp: psychologist.crp,
        phone: psychologist.phone,
        email: psychologist.email,
        pricePerSession: 1000,
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 'invalid',
      },
    }

    const response = await createPsychologistController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
