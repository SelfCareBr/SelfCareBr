import { appConfig } from '@backend/shared/config'
import { InvalidRefreshTokenError } from '@backend/shared/errors'
import { JsonWebTokenJwtProvider, JwtProviderInterface } from '@backend/shared/providers'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Jwt,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import { InMemoryPsychologistsRepository } from '../../../infra'
import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'
import { createFakePsychologist } from '../../entities'
import { AuthenticationTokensPsychologistService } from '../../services/authentication-tokens-psychologist'
import {
  RefreshPsychologistTokenUseCase,
  RefreshPsychologistTokenUseCaseOutput,
} from './refresh-psychologist-token.use-case'

describe('RefreshPsychologistTokenUseCaseOutput - RefreshTokenPsychologist', () => {
  let psychologistsRepository: PsychologistsRepositoryInterface
  let jwtProvider: JwtProviderInterface
  let refreshTokenPsychologistUseCase: RefreshPsychologistTokenUseCase

  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()
    jwtProvider = new JsonWebTokenJwtProvider()
    const authenticationTokensPsychologistService = new AuthenticationTokensPsychologistService(
      jwtProvider
    )

    refreshTokenPsychologistUseCase = new RefreshPsychologistTokenUseCase(
      psychologistsRepository,
      jwtProvider,
      authenticationTokensPsychologistService
    )
  })

  test('Deve ser possível regerar o refresh token com um jwt válido', async () => {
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

    const token = Jwt.create(refreshToken).value as Jwt

    const result = await refreshTokenPsychologistUseCase.execute({
      refreshToken: token,
    })

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toHaveProperty('refreshToken')
  })

  test('Deve salvar o novo refresh token no banco de dados', async () => {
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

    const token = Jwt.create(refreshToken).value as Jwt

    const result = await refreshTokenPsychologistUseCase.execute({
      refreshToken: token,
    })

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toHaveProperty('refreshToken')

    const psychologistOnDatabase = await psychologistsRepository.findFirst({
      filter: {
        id: psychologist.id,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(psychologistOnDatabase?.refreshToken).toEqual(
      (result.value as RefreshPsychologistTokenUseCaseOutput.Success).refreshToken
    )
  })

  test('Deve invalidar os refresh tokens antigos no banco de dados', async () => {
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

    const token = Jwt.create(refreshToken).value as Jwt

    const result = await refreshTokenPsychologistUseCase.execute({
      refreshToken: token,
    })

    const psychologistOnDatabase = await psychologistsRepository.findFirst({
      filter: {
        id: psychologist.id,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(result.isRight()).toBeTruthy()
    expect(psychologistOnDatabase?.refreshToken).toEqual(
      (result.value as RefreshPsychologistTokenUseCaseOutput.Success).refreshToken
    )
  })

  test('Não deve ser possível regerar com um refresh token com a secret diferente', async () => {
    const psychologist = createFakePsychologist()

    const invalidRefreshToken = jwtProvider.create(
      {
        subject: '',
        expiresIn: appConfig.jwt.psychologist.refreshToken.expiresIn,
      },
      'another-secret'
    )

    const token = Jwt.create(invalidRefreshToken).value as Jwt

    await psychologistsRepository.save(psychologist)

    const result = await refreshTokenPsychologistUseCase.execute({
      refreshToken: token,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(InvalidRefreshTokenError)
  })

  test('Não deve ser possível regerar com um refresh token com um id não cadastrado', async () => {
    const notOnDatabaseId = '43f987d1-1457-4bd2-be40-a4e9064522f5'

    const psychologist = createFakePsychologist()
    const refreshToken = jwtProvider.create(
      {
        subject: psychologist.id.value,
        expiresIn: appConfig.jwt.psychologist.refreshToken.expiresIn,
      },
      appConfig.jwt.psychologist.refreshToken.secret
    )

    const refreshTokenWithNotOnDatabase = jwtProvider.create(
      {
        subject: notOnDatabaseId,
        expiresIn: appConfig.jwt.psychologist.refreshToken.expiresIn,
      },
      appConfig.jwt.psychologist.refreshToken.secret
    )

    psychologist.changeRefreshToken(Jwt.create(refreshToken).value as Jwt)
    await psychologistsRepository.save(psychologist)

    const token = Jwt.create(refreshTokenWithNotOnDatabase).value as Jwt

    const result = await refreshTokenPsychologistUseCase.execute({
      refreshToken: token,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(InvalidRefreshTokenError)
  })

  test('Não deve ser possível regerar com um refresh token com um refreshToken não cadastrado', async () => {
    const psychologist = createFakePsychologist()
    const refreshToken = jwtProvider.create(
      {
        subject: psychologist.id.value,
        expiresIn: appConfig.jwt.psychologist.refreshToken.expiresIn,
      },
      appConfig.jwt.psychologist.refreshToken.secret
    )

    await psychologistsRepository.save(psychologist)

    const token = Jwt.create(refreshToken).value as Jwt

    const result = await refreshTokenPsychologistUseCase.execute({
      refreshToken: token,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(InvalidRefreshTokenError)
  })

  test('Não deve ser possível regerar o refresh token com um id de psicólogo invalido', async () => {
    jest.useFakeTimers().setSystemTime(new Date(2020, 1, 1))

    const psychologist = createFakePsychologist()
    const refreshToken = jwtProvider.create(
      {
        subject: 'invalid',
        expiresIn: appConfig.jwt.psychologist.refreshToken.expiresIn,
      },
      appConfig.jwt.psychologist.refreshToken.secret
    )

    psychologist.changeRefreshToken(Jwt.create(refreshToken).value as Jwt)
    await psychologistsRepository.save(psychologist)

    const token = Jwt.create(refreshToken).value as Jwt

    const result = await refreshTokenPsychologistUseCase.execute({
      refreshToken: token,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
