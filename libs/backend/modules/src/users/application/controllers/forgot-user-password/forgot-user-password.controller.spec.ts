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

import { UsersRepositoryInterface } from '../../../domain/contracts'
import { createFakeUser } from '../../../domain/entities'
import { AuthenticationTokensUserService } from '../../../domain/services/authentication-tokens-user'
import { ForgotUserPasswordUseCase } from '../../../domain/use-cases/forgot-user-password'
import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { ForgotUserPasswordController } from './forgot-user-password.controller'

let usersRepository: UsersRepositoryInterface
let jwtProvider: JwtProviderInterface
let hashProvider: HashProviderInterface
let storageProvider: StorageProviderInterface
let forgotUserPasswordController: ForgotUserPasswordController

describe('Controller - ForgotUserPassword', () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()

    jwtProvider = new JsonWebTokenJwtProvider()
    hashProvider = new FakeHashProvider()
    storageProvider = new FakeStorageProvider()

    const authenticationTokensUserService = new AuthenticationTokensUserService(jwtProvider)

    const forgotUserPasswordUseCase = new ForgotUserPasswordUseCase(
      usersRepository,
      jwtProvider,
      hashProvider,
      storageProvider,
      authenticationTokensUserService
    )

    forgotUserPasswordController = new ForgotUserPasswordController(forgotUserPasswordUseCase)
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const user = createFakeUser()

    await usersRepository.save(user)

    const forgotToken = jwtProvider.create(
      {
        subject: user.id.value,
        expiresIn: appConfig.jwt.user.forgotToken.expiresIn,
      },
      appConfig.jwt.user.forgotToken.secret
    )

    const request: HttpRequest = {
      body: {
        forgotToken,
        newPassword: 'newVal1dPass',
      },
    }

    const response = await forgotUserPasswordController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const user = createFakeUser()

    const forgotToken = jwtProvider.create(
      {
        subject: user.id.value,
        expiresIn: appConfig.jwt.user.forgotToken.expiresIn,
      },
      appConfig.jwt.user.forgotToken.secret
    )

    const request: HttpRequest = {
      body: {
        forgotToken,
        newPassword: 'newVal1dPass',
      },
    }

    const response = await forgotUserPasswordController.handle(request)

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

    const response = await forgotUserPasswordController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um emailOrPhone inválido', async () => {
    const user = createFakeUser()

    const forgotToken = jwtProvider.create(
      {
        subject: user.id.value,
        expiresIn: appConfig.jwt.user.forgotToken.expiresIn,
      },
      appConfig.jwt.user.forgotToken.secret
    )

    const request: HttpRequest = {
      body: {
        forgotToken,
        newPassword: 'invalid',
      },
    }

    const response = await forgotUserPasswordController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
