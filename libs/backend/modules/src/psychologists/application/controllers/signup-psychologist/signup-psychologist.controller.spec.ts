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

import { InMemoryWalletsRepository } from '../../../../wallets/infra/database/in-memory'
import { createFakePsychologist } from '../../../domain'
import { PsychologistsRepositoryInterface } from '../../../domain'
import { SignupPsychologistUseCase } from '../../../domain/use-cases/signup-psychologist'
import { InMemoryPsychologistsRepository } from '../../../infra/database/in-memory'
import { SignupPsychologistController } from './signup-psychologist.controller'

let signupPsychologistController: SignupPsychologistController
let psychologistsRepository: PsychologistsRepositoryInterface
let hashProvider: HashProviderInterface
let storageProvider: StorageProviderInterface
let imageManipulationProvider: ImageManipulationProviderInterface
let walletsRepository: InMemoryWalletsRepository

describe('Controller - SignupPsychologist', () => {
  beforeEach(() => {
    hashProvider = new FakeHashProvider()
    storageProvider = new FakeStorageProvider()
    imageManipulationProvider = new FakeImageManipulationProvider()
    psychologistsRepository = new InMemoryPsychologistsRepository()
    walletsRepository = new InMemoryWalletsRepository()

    const signupPsychologistUseCase = new SignupPsychologistUseCase(
      psychologistsRepository,
      walletsRepository,
      hashProvider,
      storageProvider,
      imageManipulationProvider
    )

    signupPsychologistController = new SignupPsychologistController(signupPsychologistUseCase)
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
        password: 'validpassword1',
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await signupPsychologistController.handle(request)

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
        password: 'validpassword1',
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await signupPsychologistController.handle(request)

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
        password: 'validpassword1',
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await signupPsychologistController.handle(request)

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
        password: 'validpassword1',
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await signupPsychologistController.handle(request)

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
        password: 'validpassword1',
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await signupPsychologistController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um password inválido', async () => {
    const psychologist = createFakePsychologist()

    const request: HttpRequest = {
      body: {
        name: psychologist.name,
        crp: psychologist.crp,
        phone: psychologist.phone,
        email: psychologist.email,
        pricePerSession: 1000,
        password: 'short',
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await signupPsychologistController.handle(request)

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
        password: 'validpassword1',
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await signupPsychologistController.handle(request)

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
        password: 'validpassword1',
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'invalid/name',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await signupPsychologistController.handle(request)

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
        password: 'validpassword1',
        specialtiesInput: ['ANXIETY', 'STRESS'],
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 'invalid',
      },
    }

    const response = await signupPsychologistController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
