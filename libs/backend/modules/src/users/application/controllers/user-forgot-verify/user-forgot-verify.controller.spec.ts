import { HttpRequest } from '@backend/shared/application'
import { QueueProviderInterface } from '@backend/shared/contracts'
import { NotFoundError } from '@backend/shared/errors'
import { FakeQueueProvider } from '@backend/shared/providers'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  UserConfirmationCodesRepositoryInterface,
  UsersRepositoryInterface,
} from '../../../domain/contracts/database/repositories'
import { createFakeUser } from '../../../domain/entities'
import { ConfirmationCodesUserService } from '../../../domain/services'
import { UserForgotVerifyUseCase } from '../../../domain/use-cases/user-forgot-verify'
import {
  InMemoryUserConfirmationCodesRepository,
  InMemoryUsersRepository,
} from '../../../infra/database/in-memory'
import { UserForgotVerifyController } from './user-forgot-verify.controller'

describe('Controller - UserForgotVerify', () => {
  let usersRepository: UsersRepositoryInterface
  let userConfirmationCodesRepository: UserConfirmationCodesRepositoryInterface
  let queueProvider: QueueProviderInterface
  let userForgotVerifyController: UserForgotVerifyController

  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    userConfirmationCodesRepository = new InMemoryUserConfirmationCodesRepository()

    queueProvider = new FakeQueueProvider()

    const confirmationCodesUserService = new ConfirmationCodesUserService(
      userConfirmationCodesRepository
    )

    const userForgotVerifyUseCase = new UserForgotVerifyUseCase(
      usersRepository,
      userConfirmationCodesRepository,
      queueProvider,

      confirmationCodesUserService
    )

    userForgotVerifyController = new UserForgotVerifyController(userForgotVerifyUseCase)
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const user = createFakeUser({ cpf: '01971752606' })
    await usersRepository.save(user)

    const request: HttpRequest = {
      body: {
        cpf: '01971752606',
      },
    }

    const response = await userForgotVerifyController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const request: HttpRequest = {
      body: {
        cpf: '01971752606',
      },
    }

    const response = await userForgotVerifyController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber um cpf inválido', async () => {
    const request: HttpRequest = {
      body: {
        cpf: 'invalid',
      },
    }

    const response = await userForgotVerifyController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
