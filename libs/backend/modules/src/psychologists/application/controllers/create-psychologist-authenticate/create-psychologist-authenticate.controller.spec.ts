import { HttpRequest } from '@backend/shared/application'
import { QueueProviderInterface } from '@backend/shared/contracts'
import { InvalidCredentialsError } from '@backend/shared/errors'
import {
  HashProviderInterface,
  FakeHashProvider,
  FakeQueueProvider,
} from '@backend/shared/providers'

import { createFakePsychologist } from '../../../domain'
import { PsychologistsRepositoryInterface } from '../../../domain'
import { PsychologistConfirmationCodesRepositoryInterface } from '../../../domain/contracts/database/repositories'
import { CreatePsychologistAuthenticateUseCase } from '../../../domain/use-cases/create-psychologist-authenticate'
import {
  InMemoryPsychologistConfirmationCodesRepository,
  InMemoryPsychologistsRepository,
} from '../../../infra/database/in-memory'
import { CreatePsychologistAuthenticateController } from './create-psychologist-authenticate.controller'

let psychologistsRepository: PsychologistsRepositoryInterface
let psychologistConfirmationCodesRepository: PsychologistConfirmationCodesRepositoryInterface
let hashProvider: HashProviderInterface
let queueProvider: QueueProviderInterface
let createPsychologistAuthenticateController: CreatePsychologistAuthenticateController

describe('Controller - CreatePsychologistAuthenticate', () => {
  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()
    psychologistConfirmationCodesRepository = new InMemoryPsychologistConfirmationCodesRepository()
    hashProvider = new FakeHashProvider()
    queueProvider = new FakeQueueProvider()

    const createPsychologistAuthenticateUseCase = new CreatePsychologistAuthenticateUseCase(
      psychologistsRepository,
      psychologistConfirmationCodesRepository,
      hashProvider,
      queueProvider
    )

    createPsychologistAuthenticateController = new CreatePsychologistAuthenticateController(
      createPsychologistAuthenticateUseCase
    )
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const request: HttpRequest = {
      body: {
        crp: psychologist.crp,
        password: 'validpassword1',
      },
    }

    const response = await createPsychologistAuthenticateController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const psychologist = createFakePsychologist()

    const request: HttpRequest = {
      body: {
        crp: psychologist.crp,
        password: 'validpassword1',
      },
    }

    const response = await createPsychologistAuthenticateController.handle(request)

    expect(response.statusCode).toBe(401)
    expect(response.data).toBeInstanceOf(InvalidCredentialsError)
  })

  test('Deve obter erro ao receber um crp inválido', async () => {
    const request: HttpRequest = {
      body: {
        crp: 'invalid',
        password: 'validpassword1',
      },
    }

    const response = await createPsychologistAuthenticateController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(InvalidCredentialsError)
  })

  test('Deve obter erro ao receber um password inválido', async () => {
    const psychologist = createFakePsychologist()

    const request: HttpRequest = {
      body: {
        crp: psychologist.crp,
        password: 'invalid',
      },
    }

    const response = await createPsychologistAuthenticateController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(InvalidCredentialsError)
  })
})
