import { HttpRequest } from '@backend/shared/application'
import { appConfig } from '@backend/shared/config'
import { NotFoundError } from '@backend/shared/errors'
import {
  HashProviderInterface,
  FakeHashProvider,
  JwtProviderInterface,
  JsonWebTokenJwtProvider,
  FakeStorageProvider,
  StorageProviderInterface,
} from '@backend/shared/providers'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { PsychologistsRepositoryInterface } from '../../../domain'
import { createFakePsychologist } from '../../../domain/entities'
import { AuthenticationTokensPsychologistService } from '../../../domain/services/authentication-tokens-psychologist'
import { ForgotPsychologistPasswordUseCase } from '../../../domain/use-cases/forgot-psychologist-password'
import { InMemoryPsychologistsRepository } from '../../../infra/database/in-memory'
import { ForgotPsychologistPasswordController } from './forgot-psychologist-password.controller'

let psychologistsRepository: PsychologistsRepositoryInterface
let jwtProvider: JwtProviderInterface
let hashProvider: HashProviderInterface
let storageProvider: StorageProviderInterface
let forgotPsychologistPasswordController: ForgotPsychologistPasswordController

describe('Controller - ForgotPsychologistPassword', () => {
  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()

    jwtProvider = new JsonWebTokenJwtProvider()
    hashProvider = new FakeHashProvider()
    storageProvider = new FakeStorageProvider()

    const authenticationTokensPsychologistService = new AuthenticationTokensPsychologistService(
      jwtProvider
    )

    const forgotPsychologistPasswordUseCase = new ForgotPsychologistPasswordUseCase(
      psychologistsRepository,
      jwtProvider,
      hashProvider,
      storageProvider,
      authenticationTokensPsychologistService
    )

    forgotPsychologistPasswordController = new ForgotPsychologistPasswordController(
      forgotPsychologistPasswordUseCase
    )
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const psychologist = createFakePsychologist()

    await psychologistsRepository.save(psychologist)

    const forgotToken = jwtProvider.create(
      {
        subject: psychologist.id.value,
        expiresIn: appConfig.jwt.psychologist.forgotToken.expiresIn,
      },
      appConfig.jwt.psychologist.forgotToken.secret
    )

    const request: HttpRequest = {
      body: {
        forgotToken,
        newPassword: 'newVal1dPass',
      },
    }

    const response = await forgotPsychologistPasswordController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const psychologist = createFakePsychologist()

    const forgotToken = jwtProvider.create(
      {
        subject: psychologist.id.value,
        expiresIn: appConfig.jwt.psychologist.forgotToken.expiresIn,
      },
      appConfig.jwt.psychologist.forgotToken.secret
    )

    const request: HttpRequest = {
      body: {
        forgotToken,
        newPassword: 'newVal1dPass',
      },
    }

    const response = await forgotPsychologistPasswordController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber um forgotToken inválido', async () => {
    const request: HttpRequest = {
      body: {
        forgotToken: 'invalid',
        newPassword: 'newVal1dPass',
      },
    }

    const response = await forgotPsychologistPasswordController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um emailOrPhone inválido', async () => {
    const psychologist = createFakePsychologist()

    const forgotToken = jwtProvider.create(
      {
        subject: psychologist.id.value,
        expiresIn: appConfig.jwt.psychologist.forgotToken.expiresIn,
      },
      appConfig.jwt.psychologist.forgotToken.secret
    )

    const request: HttpRequest = {
      body: {
        forgotToken,
        newPassword: 'invalid',
      },
    }

    const response = await forgotPsychologistPasswordController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
