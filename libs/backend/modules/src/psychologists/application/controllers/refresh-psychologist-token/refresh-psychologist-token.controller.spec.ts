import { HttpRequest } from '@backend/shared/application'
import { appConfig } from '@backend/shared/config'
import { InvalidRefreshTokenError } from '@backend/shared/errors'
import { JsonWebTokenJwtProvider, JwtProviderInterface } from '@backend/shared/providers'
import { Jwt, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  PsychologistsRepositoryInterface,
  RefreshPsychologistTokenUseCase,
  createFakePsychologist,
} from '../../../domain'
import { AuthenticationTokensPsychologistService } from '../../../domain/services/authentication-tokens-psychologist'
import { InMemoryPsychologistsRepository } from '../../../infra/database/in-memory'
import { RefreshPsychologistTokenController } from './refresh-psychologist-token.controller'

describe('Controller - RefreshPsychologistToken', () => {
  let psychologistsRepository: PsychologistsRepositoryInterface
  let jwtProvider: JwtProviderInterface
  let refreshTokenPsychologistController: RefreshPsychologistTokenController

  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()
    jwtProvider = new JsonWebTokenJwtProvider()

    const authenticationTokensPsychologistService = new AuthenticationTokensPsychologistService(
      jwtProvider
    )

    const refreshTokenPsychologistUseCase = new RefreshPsychologistTokenUseCase(
      psychologistsRepository,
      jwtProvider,
      authenticationTokensPsychologistService
    )

    refreshTokenPsychologistController = new RefreshPsychologistTokenController(
      refreshTokenPsychologistUseCase
    )
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    jest.useFakeTimers().setSystemTime(new Date(2020, 1, 1))

    const psychologist = createFakePsychologist()
    const refreshToken = jwtProvider.create(
      {
        subject: psychologist.id.value,
        expiresIn: appConfig.jwt.psychologist.refreshToken.expiresIn,
      },
      appConfig.jwt.psychologist.refreshToken.secret
    )

    psychologist.changeRefreshToken(Jwt.create(refreshToken).value as Jwt)
    await psychologistsRepository.save(psychologist)

    const request: HttpRequest = {
      body: {
        refreshToken,
      },
    }

    const response = await refreshTokenPsychologistController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const psychologist = createFakePsychologist()
    const refreshToken = jwtProvider.create(
      {
        subject: psychologist.id.value,
        expiresIn: appConfig.jwt.psychologist.refreshToken.expiresIn,
      },
      appConfig.jwt.psychologist.refreshToken.secret
    )

    const request: HttpRequest = {
      body: {
        refreshToken,
      },
    }

    const response = await refreshTokenPsychologistController.handle(request)

    expect(response.statusCode).toBe(401)
    expect(response.data).toBeInstanceOf(InvalidRefreshTokenError)
  })

  test('Deve obter erro ao receber um refreshToken inválido', async () => {
    const request: HttpRequest = {
      body: {
        refreshToken: 'invalid',
      },
    }

    const response = await refreshTokenPsychologistController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
