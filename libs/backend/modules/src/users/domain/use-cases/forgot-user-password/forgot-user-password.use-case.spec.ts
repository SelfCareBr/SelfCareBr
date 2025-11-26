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

import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { UsersRepositoryInterface } from '../../contracts/database/repositories'
import { createFakeUser } from '../../entities'
import { AuthenticationTokensUserService } from '../../services/authentication-tokens-user'
import {
  ForgotUserPasswordUseCase,
  ForgotUserPasswordUseCaseOutput,
} from './forgot-user-password.use-case'

let usersRepository: UsersRepositoryInterface
let jwtProvider: JwtProviderInterface
let hashProvider: HashProviderInterface
let storageProvider: StorageProviderInterface
let forgotUserPasswordUseCase: ForgotUserPasswordUseCase

describe('UseCase - ForgotUserPassword', () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()

    jwtProvider = new JsonWebTokenJwtProvider()
    hashProvider = new FakeHashProvider()
    storageProvider = new FakeStorageProvider()

    const authenticationTokensUserService = new AuthenticationTokensUserService(jwtProvider)

    forgotUserPasswordUseCase = new ForgotUserPasswordUseCase(
      usersRepository,
      jwtProvider,
      hashProvider,
      storageProvider,
      authenticationTokensUserService
    )
  })

  test('Deve ser possível finalizar a alteração de senha', async () => {
    const user = createFakeUser()

    await usersRepository.save(user)

    const token = jwtProvider.create(
      {
        subject: user.id.value,
        expiresIn: appConfig.jwt.user.forgotToken.expiresIn,
      },
      appConfig.jwt.user.forgotToken.secret
    )

    const forgotToken = Jwt.create(token).value as Jwt
    const newPassword = Password.create('newVal1dPass').value as Password

    const result = await forgotUserPasswordUseCase.execute({
      forgotToken,
      newPassword,
    })

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toEqual(
      expect.objectContaining({
        accessToken: expect.any(String),
        refreshToken: expect.any(String),
        user: {
          id: user.id.value,
          name: user.name,
          avatar: null,
          cpf: user.cpf,
          phone: user.phone,
          createdAt: user.createdAt.value.toISOString(),
          createdByUser: null,
        },
      })
    )
  })

  test('Deve atualizar a senha encriptada no banco em caso de sucesso', async () => {
    const user = createFakeUser()

    await usersRepository.save(user)

    const token = jwtProvider.create(
      {
        subject: user.id.value,
        expiresIn: appConfig.jwt.user.forgotToken.expiresIn,
      },
      appConfig.jwt.user.forgotToken.secret
    )

    const forgotToken = Jwt.create(token).value as Jwt
    const newPassword = Password.create('newVal1dPass').value as Password

    const result = await forgotUserPasswordUseCase.execute({
      forgotToken,
      newPassword,
    })

    const updatedUser = await usersRepository.findFirst({
      filter: {
        id: user.id,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(result.isRight()).toBeTruthy()
    expect(updatedUser?.password).toBe('hashed-newVal1dPass')
  })

  test('Deve remover os refresh tokens antigos em caso de sucesso', async () => {
    const user = createFakeUser()

    user.changeRefreshToken(
      Jwt.create(
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2NTI2NjI2MjIsImV4cCI6MTY1MjY2MzUyMiwic3ViIjoiZDFmNTk0MjUtMzA5Zi00YmJlLWFiNTItMGVhYWM2YzE3YWI1In0.fv5JLREzTZd5W8ufBDg3bojkhK6bPcY675KHKgU__yA'
      ).value as Jwt
    )

    await usersRepository.save(user)

    const token = jwtProvider.create(
      {
        subject: user.id.value,
        expiresIn: appConfig.jwt.user.forgotToken.expiresIn,
      },
      appConfig.jwt.user.forgotToken.secret
    )

    const forgotToken = Jwt.create(token).value as Jwt
    const newPassword = Password.create('newVal1dPass').value as Password

    const result = await forgotUserPasswordUseCase.execute({
      forgotToken,
      newPassword,
    })

    const userOnDatabase = await usersRepository.findFirst({
      filter: {
        id: user.id,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(result.isRight()).toBeTruthy()
    expect(userOnDatabase?.refreshToken).toBe(
      (result.value as ForgotUserPasswordUseCaseOutput.Success).refreshToken
    )
  })

  test('Não deve aceitar um token de de um usuário com id inválido', async () => {
    const token = jwtProvider.create(
      {
        subject: 'invalid',
        expiresIn: appConfig.jwt.user.forgotToken.expiresIn,
      },
      appConfig.jwt.user.forgotToken.secret
    )

    const forgotToken = Jwt.create(token).value as Jwt
    const newPassword = Password.create('newVal1dPass').value as Password

    const result = await forgotUserPasswordUseCase.execute({
      forgotToken,
      newPassword,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve aceitar um token com um id de usuário inexistente', async () => {
    const user = createFakeUser()

    const token = jwtProvider.create(
      {
        subject: user.id.value,
        expiresIn: appConfig.jwt.user.forgotToken.expiresIn,
      },
      appConfig.jwt.user.forgotToken.secret
    )

    const forgotToken = Jwt.create(token).value as Jwt
    const newPassword = Password.create('newVal1dPass').value as Password

    const result = await forgotUserPasswordUseCase.execute({
      forgotToken,
      newPassword,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.USER))
  })

  test('Não deve aceitar um forgotToken expirado', async () => {
    jest.useFakeTimers().setSystemTime(new Date(2020, 1, 1))

    const user = createFakeUser()

    await usersRepository.save(user)

    const token = jwtProvider.create(
      {
        subject: user.id.value,
        expiresIn: appConfig.jwt.user.forgotToken.expiresIn,
      },
      appConfig.jwt.user.forgotToken.secret
    )

    jest.useFakeTimers().setSystemTime(new Date(2020, 1, 2))

    const forgotToken = Jwt.create(token).value as Jwt
    const newPassword = Password.create('newVal1dPass').value as Password

    const result = await forgotUserPasswordUseCase.execute({
      forgotToken,
      newPassword,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ExpiredJwtTokenError)
  })
})
