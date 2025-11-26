import { appConfig } from '@backend/shared/config'
import { InvalidRefreshTokenError } from '@backend/shared/errors'
import { JsonWebTokenJwtProvider, JwtProviderInterface } from '@backend/shared/providers'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Jwt,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { UsersRepositoryInterface } from '../../contracts'
import { createFakeUser } from '../../entities'
import { AuthenticationTokensUserService } from '../../services/authentication-tokens-user'
import {
  RefreshUserTokenUseCase,
  RefreshUserTokenUseCaseOutput,
} from './refresh-user-token.use-case'

describe('RefreshUserTokenUseCaseOutput - RefreshTokenUser', () => {
  let usersRepository: UsersRepositoryInterface
  let jwtProvider: JwtProviderInterface
  let refreshTokenUserUseCase: RefreshUserTokenUseCase

  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    jwtProvider = new JsonWebTokenJwtProvider()
    const authenticationTokensUserService = new AuthenticationTokensUserService(jwtProvider)

    refreshTokenUserUseCase = new RefreshUserTokenUseCase(
      usersRepository,
      jwtProvider,
      authenticationTokensUserService
    )
  })

  test('Deve ser possível regerar o refresh token com um jwt válido', async () => {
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

    const token = Jwt.create(refreshToken).value as Jwt

    const result = await refreshTokenUserUseCase.execute({
      refreshToken: token,
    })

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toHaveProperty('refreshToken')
  })

  test('Deve salvar o novo refresh token no banco de dados', async () => {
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

    const token = Jwt.create(refreshToken).value as Jwt

    const result = await refreshTokenUserUseCase.execute({
      refreshToken: token,
    })

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toHaveProperty('refreshToken')

    const userOnDatabase = await usersRepository.findFirst({
      filter: {
        id: user.id,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(userOnDatabase?.refreshToken).toEqual(
      (result.value as RefreshUserTokenUseCaseOutput.Success).refreshToken
    )
  })

  test('Deve invalidar os refresh tokens antigos no banco de dados', async () => {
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

    const token = Jwt.create(refreshToken).value as Jwt

    const result = await refreshTokenUserUseCase.execute({
      refreshToken: token,
    })

    const userOnDatabase = await usersRepository.findFirst({
      filter: {
        id: user.id,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(result.isRight()).toBeTruthy()
    expect(userOnDatabase?.refreshToken).toEqual(
      (result.value as RefreshUserTokenUseCaseOutput.Success).refreshToken
    )
  })

  test('Não deve ser possível regerar com um refresh token com a secret diferente', async () => {
    const user = createFakeUser()

    const invalidRefreshToken = jwtProvider.create(
      {
        subject: '',
        expiresIn: appConfig.jwt.user.refreshToken.expiresIn,
      },
      'another-secret'
    )

    const token = Jwt.create(invalidRefreshToken).value as Jwt

    await usersRepository.save(user)

    const result = await refreshTokenUserUseCase.execute({
      refreshToken: token,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(InvalidRefreshTokenError)
  })

  test('Não deve ser possível regerar com um refresh token com um id não cadastrado', async () => {
    const notOnDatabaseId = '43f987d1-1457-4bd2-be40-a4e9064522f5'

    const user = createFakeUser()
    const refreshToken = jwtProvider.create(
      {
        subject: user.id.value,
        expiresIn: appConfig.jwt.user.refreshToken.expiresIn,
      },
      appConfig.jwt.user.refreshToken.secret
    )

    const refreshTokenWithNotOnDatabase = jwtProvider.create(
      {
        subject: notOnDatabaseId,
        expiresIn: appConfig.jwt.user.refreshToken.expiresIn,
      },
      appConfig.jwt.user.refreshToken.secret
    )

    user.changeRefreshToken(Jwt.create(refreshToken).value as Jwt)
    await usersRepository.save(user)

    const token = Jwt.create(refreshTokenWithNotOnDatabase).value as Jwt

    const result = await refreshTokenUserUseCase.execute({
      refreshToken: token,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(InvalidRefreshTokenError)
  })

  test('Não deve ser possível regerar com um refresh token com um refreshToken não cadastrado', async () => {
    const user = createFakeUser()
    const refreshToken = jwtProvider.create(
      {
        subject: user.id.value,
        expiresIn: appConfig.jwt.user.refreshToken.expiresIn,
      },
      appConfig.jwt.user.refreshToken.secret
    )

    await usersRepository.save(user)

    const token = Jwt.create(refreshToken).value as Jwt

    const result = await refreshTokenUserUseCase.execute({
      refreshToken: token,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(InvalidRefreshTokenError)
  })

  test('Não deve ser possível regerar o refresh token com um id de usuário invalido', async () => {
    jest.useFakeTimers().setSystemTime(new Date(2020, 1, 1))

    const user = createFakeUser()
    const refreshToken = jwtProvider.create(
      {
        subject: 'invalid',
        expiresIn: appConfig.jwt.user.refreshToken.expiresIn,
      },
      appConfig.jwt.user.refreshToken.secret
    )

    user.changeRefreshToken(Jwt.create(refreshToken).value as Jwt)
    await usersRepository.save(user)

    const token = Jwt.create(refreshToken).value as Jwt

    const result = await refreshTokenUserUseCase.execute({
      refreshToken: token,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
