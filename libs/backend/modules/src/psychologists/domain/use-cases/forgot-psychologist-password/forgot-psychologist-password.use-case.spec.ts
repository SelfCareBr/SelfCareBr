import { appConfig } from '@backend/shared/config'
import { ListOfEntities, NotFoundError, ExpiredJwtTokenError } from '@backend/shared/errors'
import {
  JwtProviderInterface,
  JsonWebTokenJwtProvider,
  FakeStorageProvider,
  StorageProviderInterface,
  HashProviderInterface,
  FakeHashProvider,
} from '@backend/shared/providers'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Jwt,
  Password,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import { InMemoryPsychologistsRepository } from '../../../infra/database/in-memory'
import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'
import { createFakePsychologist } from '../../entities'
import { AuthenticationTokensPsychologistService } from '../../services/authentication-tokens-psychologist'
import {
  ForgotPsychologistPasswordUseCase,
  ForgotPsychologistPasswordUseCaseOutput,
} from './forgot-psychologist-password.use-case'

let psychologistsRepository: PsychologistsRepositoryInterface
let jwtProvider: JwtProviderInterface
let hashProvider: HashProviderInterface
let storageProvider: StorageProviderInterface
let forgotPsychologistPasswordUseCase: ForgotPsychologistPasswordUseCase

describe('UseCase - ForgotPsychologistPassword', () => {
  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()

    jwtProvider = new JsonWebTokenJwtProvider()
    hashProvider = new FakeHashProvider()
    storageProvider = new FakeStorageProvider()

    const authenticationTokensPsychologistService = new AuthenticationTokensPsychologistService(
      jwtProvider
    )

    forgotPsychologistPasswordUseCase = new ForgotPsychologistPasswordUseCase(
      psychologistsRepository,
      jwtProvider,
      hashProvider,
      storageProvider,
      authenticationTokensPsychologistService
    )
  })

  test('Deve ser possível finalizar a alteração de senha', async () => {
    const psychologist = createFakePsychologist()

    await psychologistsRepository.save(psychologist)

    const token = jwtProvider.create(
      {
        subject: psychologist.id.value,
        expiresIn: appConfig.jwt.psychologist.forgotToken.expiresIn,
      },
      appConfig.jwt.psychologist.forgotToken.secret
    )

    const forgotToken = Jwt.create(token).value as Jwt
    const newPassword = Password.create('newVal1dPass').value as Password

    const result = await forgotPsychologistPasswordUseCase.execute({
      forgotToken,
      newPassword,
    })

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toEqual(
      expect.objectContaining({
        accessToken: expect.any(String),
        refreshToken: expect.any(String),
        psychologist: {
          id: psychologist.id.value,
          name: psychologist.name,
          avatar: null,
          crp: psychologist.crp,
          phone: psychologist.phone,
          createdAt: psychologist.createdAt.value.toISOString(),
        },
      })
    )
  })

  test('Deve atualizar a senha encriptada no banco em caso de sucesso', async () => {
    const psychologist = createFakePsychologist()

    await psychologistsRepository.save(psychologist)

    const token = jwtProvider.create(
      {
        subject: psychologist.id.value,
        expiresIn: appConfig.jwt.psychologist.forgotToken.expiresIn,
      },
      appConfig.jwt.psychologist.forgotToken.secret
    )

    const forgotToken = Jwt.create(token).value as Jwt
    const newPassword = Password.create('newVal1dPass').value as Password

    const result = await forgotPsychologistPasswordUseCase.execute({
      forgotToken,
      newPassword,
    })

    const updatedPsychologist = await psychologistsRepository.findFirst({
      filter: {
        id: psychologist.id,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(result.isRight()).toBeTruthy()
    expect(updatedPsychologist?.password).toBe('hashed-newVal1dPass')
  })

  test('Deve remover os refresh tokens antigos em caso de sucesso', async () => {
    const psychologist = createFakePsychologist()

    psychologist.changeRefreshToken(
      Jwt.create(
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2NTI2NjI2MjIsImV4cCI6MTY1MjY2MzUyMiwic3ViIjoiZDFmNTk0MjUtMzA5Zi00YmJlLWFiNTItMGVhYWM2YzE3YWI1In0.fv5JLREzTZd5W8ufBDg3bojkhK6bPcY675KHKgU__yA'
      ).value as Jwt
    )

    await psychologistsRepository.save(psychologist)

    const token = jwtProvider.create(
      {
        subject: psychologist.id.value,
        expiresIn: appConfig.jwt.psychologist.forgotToken.expiresIn,
      },
      appConfig.jwt.psychologist.forgotToken.secret
    )

    const forgotToken = Jwt.create(token).value as Jwt
    const newPassword = Password.create('newVal1dPass').value as Password

    const result = await forgotPsychologistPasswordUseCase.execute({
      forgotToken,
      newPassword,
    })

    const psychologistOnDatabase = await psychologistsRepository.findFirst({
      filter: {
        id: psychologist.id,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(result.isRight()).toBeTruthy()
    expect(psychologistOnDatabase?.refreshToken).toBe(
      (result.value as ForgotPsychologistPasswordUseCaseOutput.Success).refreshToken
    )
  })

  test('Não deve aceitar um token de de um psicólogo com id inválido', async () => {
    const token = jwtProvider.create(
      {
        subject: 'invalid',
        expiresIn: appConfig.jwt.psychologist.forgotToken.expiresIn,
      },
      appConfig.jwt.psychologist.forgotToken.secret
    )

    const forgotToken = Jwt.create(token).value as Jwt
    const newPassword = Password.create('newVal1dPass').value as Password

    const result = await forgotPsychologistPasswordUseCase.execute({
      forgotToken,
      newPassword,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve aceitar um token com um id de psicólogo inexistente', async () => {
    const psychologist = createFakePsychologist()

    const token = jwtProvider.create(
      {
        subject: psychologist.id.value,
        expiresIn: appConfig.jwt.psychologist.forgotToken.expiresIn,
      },
      appConfig.jwt.psychologist.forgotToken.secret
    )

    const forgotToken = Jwt.create(token).value as Jwt
    const newPassword = Password.create('newVal1dPass').value as Password

    const result = await forgotPsychologistPasswordUseCase.execute({
      forgotToken,
      newPassword,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.PSYCHOLOGIST))
  })

  test('Não deve aceitar um forgotToken expirado', async () => {
    jest.useFakeTimers().setSystemTime(new Date(2020, 1, 1))

    const psychologist = createFakePsychologist()

    await psychologistsRepository.save(psychologist)

    const token = jwtProvider.create(
      {
        subject: psychologist.id.value,
        expiresIn: appConfig.jwt.psychologist.forgotToken.expiresIn,
      },
      appConfig.jwt.psychologist.forgotToken.secret
    )

    jest.useFakeTimers().setSystemTime(new Date(2020, 1, 2))

    const forgotToken = Jwt.create(token).value as Jwt
    const newPassword = Password.create('newVal1dPass').value as Password

    const result = await forgotPsychologistPasswordUseCase.execute({
      forgotToken,
      newPassword,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ExpiredJwtTokenError)
  })
})
