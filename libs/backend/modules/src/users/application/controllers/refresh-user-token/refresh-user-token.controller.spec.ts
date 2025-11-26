import { HttpRequest } from '@backend/shared/application'
import { appConfig } from '@backend/shared/config'
import { InvalidRefreshTokenError } from '@backend/shared/errors'
import { JsonWebTokenJwtProvider, JwtProviderInterface } from '@backend/shared/providers'
import { Jwt, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { UsersRepositoryInterface, RefreshUserTokenUseCase, createFakeUser } from '../../../domain'
import { AuthenticationTokensUserService } from '../../../domain/services/authentication-tokens-user'
import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { RefreshUserTokenController } from './refresh-user-token.controller'

describe('Controller - RefreshUserToken', () => {
  let usersRepository: UsersRepositoryInterface
  let jwtProvider: JwtProviderInterface
  let refreshTokenUserController: RefreshUserTokenController

  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    jwtProvider = new JsonWebTokenJwtProvider()

    const authenticationTokensUserService = new AuthenticationTokensUserService(jwtProvider)

    const refreshTokenUserUseCase = new RefreshUserTokenUseCase(
      usersRepository,
      jwtProvider,
      authenticationTokensUserService
    )

    refreshTokenUserController = new RefreshUserTokenController(refreshTokenUserUseCase)
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    jest.useFakeTimers().setSystemTime(new Date(2020, 1, 1))

    const user = createFakeUser()
    const refreshToken = jwtProvider.create(
      {
        subject: user.id.value,
        expiresIn: appConfig.jwt.user.refreshToken.expiresIn,
      },
      appConfig.jwt.user.refreshToken.secret
    )

    user.changeRefreshToken(Jwt.create(refreshToken).value as Jwt)
    await usersRepository.save(user)

    const request: HttpRequest = {
      body: {
        refreshToken,
      },
    }

    const response = await refreshTokenUserController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const user = createFakeUser()
    const refreshToken = jwtProvider.create(
      {
        subject: user.id.value,
        expiresIn: appConfig.jwt.user.refreshToken.expiresIn,
      },
      appConfig.jwt.user.refreshToken.secret
    )

    const request: HttpRequest = {
      body: {
        refreshToken,
      },
    }

    const response = await refreshTokenUserController.handle(request)

    expect(response.statusCode).toBe(401)
    expect(response.data).toBeInstanceOf(InvalidRefreshTokenError)
  })

  test('Deve obter erro ao receber um refreshToken inválido', async () => {
    const request: HttpRequest = {
      body: {
        refreshToken: 'invalid',
      },
    }

    const response = await refreshTokenUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
