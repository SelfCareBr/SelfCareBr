import { HttpRequest } from '@backend/shared/application'
import { NotFoundError } from '@backend/shared/errors'
import {
  JwtProviderInterface,
  StorageProviderInterface,
  JsonWebTokenJwtProvider,
  FakeStorageProvider,
} from '@backend/shared/providers'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  PsychologistConfirmationCodesRepositoryInterface,
  PsychologistsRepositoryInterface,
} from '../../../domain/contracts/database/repositories'
import {
  createFakePsychologist,
  createFakePsychologistConfirmationCode,
} from '../../../domain/entities'
import { AuthenticationTokensPsychologistService } from '../../../domain/services/authentication-tokens-psychologist'
import { ConfirmPsychologistAuthenticateUseCase } from '../../../domain/use-cases/confirm-psychologist-authenticate'
import {
  InMemoryPsychologistConfirmationCodesRepository,
  InMemoryPsychologistsRepository,
} from '../../../infra/database/in-memory'
import { ConfirmPsychologistAuthenticateController } from './confirm-psychologist-authenticate.controller'

describe('Controller - ConfirmPsychologistAuthenticate', () => {
  let psychologistsRepository: PsychologistsRepositoryInterface
  let psychologistConfirmationCodesRepository: PsychologistConfirmationCodesRepositoryInterface
  let jwtProvider: JwtProviderInterface
  let storageProvider: StorageProviderInterface
  let confirmPsychologistAuthenticateController: ConfirmPsychologistAuthenticateController

  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()
    psychologistConfirmationCodesRepository = new InMemoryPsychologistConfirmationCodesRepository()
    jwtProvider = new JsonWebTokenJwtProvider()
    storageProvider = new FakeStorageProvider()

    const authenticationTokensPsychologistService = new AuthenticationTokensPsychologistService(
      jwtProvider
    )

    const confirmPsychologistAuthenticateUseCase = new ConfirmPsychologistAuthenticateUseCase(
      psychologistsRepository,
      psychologistConfirmationCodesRepository,
      storageProvider,
      authenticationTokensPsychologistService
    )

    confirmPsychologistAuthenticateController = new ConfirmPsychologistAuthenticateController(
      confirmPsychologistAuthenticateUseCase
    )
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const psychologist = createFakePsychologist({ avatar: 'image.jpg' })
    await psychologistsRepository.save(psychologist)

    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '123456',
    })
    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    const request: HttpRequest = {
      body: {
        crp: psychologist.crp,
        confirmationCode: psychologistConfirmationCode.confirmationCode,
      },
    }

    const response = await confirmPsychologistAuthenticateController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const psychologist = createFakePsychologist({ avatar: 'image.jpg' })
    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '123456',
    })

    const request: HttpRequest = {
      body: {
        crp: psychologist.crp,
        confirmationCode: psychologistConfirmationCode.confirmationCode,
      },
    }

    const response = await confirmPsychologistAuthenticateController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber um crp inválido', async () => {
    const psychologist = createFakePsychologist({ avatar: 'image.jpg' })
    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '123456',
    })

    const request: HttpRequest = {
      body: {
        crp: 'invalid',
        confirmationCode: psychologistConfirmationCode.confirmationCode,
      },
    }

    const response = await confirmPsychologistAuthenticateController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um confirmationCode inválido', async () => {
    const psychologist = createFakePsychologist({ avatar: 'image.jpg' })

    const request: HttpRequest = {
      body: {
        crp: psychologist.crp,
        confirmationCode: 'invalid',
      },
    }

    const response = await confirmPsychologistAuthenticateController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
