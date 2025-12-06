import { HttpRequest } from '@backend/shared/application'
import { NotFoundError } from '@backend/shared/errors'
import {
  JwtProviderInterface,
  StorageProviderInterface,
  JsonWebTokenJwtProvider,
  FakeStorageProvider,
} from '@backend/shared/providers'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { createFakeWallet } from '../../../../wallets/domain'
import { InMemoryWalletsRepository } from '../../../../wallets/infra/database/in-memory'
import {
  UserConfirmationCodesRepositoryInterface,
  UsersRepositoryInterface,
} from '../../../domain/contracts/database/repositories'
import { createFakeUser, createFakeUserConfirmationCode } from '../../../domain/entities'
import { AuthenticationTokensUserService } from '../../../domain/services/authentication-tokens-user'
import { ConfirmUserAuthenticateUseCase } from '../../../domain/use-cases/confirm-user-authenticate'
import {
  InMemoryUserConfirmationCodesRepository,
  InMemoryUsersRepository,
} from '../../../infra/database/in-memory'
import { ConfirmUserAuthenticateController } from './confirm-user-authenticate.controller'

describe('Controller - ConfirmUserAuthenticate', () => {
  let usersRepository: UsersRepositoryInterface
  let userConfirmationCodesRepository: UserConfirmationCodesRepositoryInterface
  let jwtProvider: JwtProviderInterface
  let storageProvider: StorageProviderInterface
  let confirmUserAuthenticateController: ConfirmUserAuthenticateController
  let walletsRepository: InMemoryWalletsRepository

  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    userConfirmationCodesRepository = new InMemoryUserConfirmationCodesRepository()
    walletsRepository = new InMemoryWalletsRepository()
    jwtProvider = new JsonWebTokenJwtProvider()
    storageProvider = new FakeStorageProvider()

    const authenticationTokensUserService = new AuthenticationTokensUserService(jwtProvider)

    const confirmUserAuthenticateUseCase = new ConfirmUserAuthenticateUseCase(
      usersRepository,
      userConfirmationCodesRepository,
      storageProvider,
      walletsRepository,
      authenticationTokensUserService
    )

    confirmUserAuthenticateController = new ConfirmUserAuthenticateController(
      confirmUserAuthenticateUseCase
    )
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const user = createFakeUser({ avatar: 'image.jpg' })
    const wallet = createFakeWallet({ id: user.walletId })
    await walletsRepository.save(wallet)
    await usersRepository.save(user)

    const userConfirmationCode = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '123456',
    })
    await userConfirmationCodesRepository.create(userConfirmationCode)

    const request: HttpRequest = {
      body: {
        cpf: user.cpf,
        confirmationCode: userConfirmationCode.confirmationCode,
      },
    }

    const response = await confirmUserAuthenticateController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const user = createFakeUser({ avatar: 'image.jpg' })
    const userConfirmationCode = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '123456',
    })

    const request: HttpRequest = {
      body: {
        cpf: user.cpf,
        confirmationCode: userConfirmationCode.confirmationCode,
      },
    }

    const response = await confirmUserAuthenticateController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber um cpf inválido', async () => {
    const user = createFakeUser({ avatar: 'image.jpg' })
    const userConfirmationCode = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '123456',
    })

    const request: HttpRequest = {
      body: {
        cpf: 'invalid',
        confirmationCode: userConfirmationCode.confirmationCode,
      },
    }

    const response = await confirmUserAuthenticateController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um confirmationCode inválido', async () => {
    const user = createFakeUser({ avatar: 'image.jpg' })

    const request: HttpRequest = {
      body: {
        cpf: user.cpf,
        confirmationCode: 'invalid',
      },
    }

    const response = await confirmUserAuthenticateController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
