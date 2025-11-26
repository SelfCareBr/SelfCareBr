import { HttpRequest } from '@backend/shared/application'
import { NotFoundError } from '@backend/shared/errors'
import { JsonWebTokenJwtProvider, JwtProviderInterface } from '@backend/shared/providers'
import {
  ConfirmationCodeObjectiveTypes,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import {
  UserConfirmationCodesRepositoryInterface,
  UsersRepositoryInterface,
} from '../../../domain/contracts/database/repositories'
import { createFakeUser, createFakeUserConfirmationCode } from '../../../domain/entities'
import { ConfirmationCodesUserService } from '../../../domain/services'
import { UserForgotConfirmUseCase } from '../../../domain/use-cases/user-forgot-confirm'
import {
  InMemoryUserConfirmationCodesRepository,
  InMemoryUsersRepository,
} from '../../../infra/database/in-memory'
import { UserForgotConfirmController } from './user-forgot-confirm.controller'

describe('Controller - UserForgotConfirm', () => {
  let jwtProvider: JwtProviderInterface
  let usersRepository: UsersRepositoryInterface
  let userConfirmationCodesRepository: UserConfirmationCodesRepositoryInterface
  let userForgotConfirmController: UserForgotConfirmController

  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    userConfirmationCodesRepository = new InMemoryUserConfirmationCodesRepository()
    jwtProvider = new JsonWebTokenJwtProvider()

    const confirmationCodesUserService = new ConfirmationCodesUserService(
      userConfirmationCodesRepository
    )

    const userConfirmUseCase = new UserForgotConfirmUseCase(
      usersRepository,
      jwtProvider,
      confirmationCodesUserService
    )

    userForgotConfirmController = new UserForgotConfirmController(userConfirmUseCase)
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const user = createFakeUser({ phone: '5537996690461' })
    await usersRepository.save(user)

    const userConfirmationCode = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '123456',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })
    await userConfirmationCodesRepository.create(userConfirmationCode)

    const request: HttpRequest = {
      body: {
        cpf: user.cpf,
        confirmationCode: userConfirmationCode.confirmationCode,
      },
    }

    const response = await userForgotConfirmController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const userConfirmationCode = createFakeUserConfirmationCode({
      phone: '5537999999999',
      confirmationCode: '123456',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })

    await userConfirmationCodesRepository.create(userConfirmationCode)

    const request: HttpRequest = {
      body: {
        cpf: '01971752606',
        confirmationCode: '654321',
      },
    }

    const response = await userForgotConfirmController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber um cpf inválido', async () => {
    const request: HttpRequest = {
      body: {
        cpf: 'invalid',
        confirmationCode: '123456',
      },
    }

    const response = await userForgotConfirmController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um confirmationCode inválido', async () => {
    const request: HttpRequest = {
      body: {
        cpf: '01971752606',
        confirmationCode: 'invalid',
      },
    }

    const response = await userForgotConfirmController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
