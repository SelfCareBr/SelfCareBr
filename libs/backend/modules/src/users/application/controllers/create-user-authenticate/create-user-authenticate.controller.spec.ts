import { HttpRequest } from '@backend/shared/application'
import { QueueProviderInterface } from '@backend/shared/contracts'
import { InvalidCredentialsError } from '@backend/shared/errors'
import {
  HashProviderInterface,
  FakeHashProvider,
  FakeQueueProvider,
} from '@backend/shared/providers'

import { createFakeUser } from '../../../domain'
import { UsersRepositoryInterface } from '../../../domain/contracts'
import { UserConfirmationCodesRepositoryInterface } from '../../../domain/contracts/database/repositories'
import { CreateUserAuthenticateUseCase } from '../../../domain/use-cases/create-user-authenticate'
import {
  InMemoryUserConfirmationCodesRepository,
  InMemoryUsersRepository,
} from '../../../infra/database/in-memory'
import { CreateUserAuthenticateController } from './create-user-authenticate.controller'

let usersRepository: UsersRepositoryInterface
let userConfirmationCodesRepository: UserConfirmationCodesRepositoryInterface
let hashProvider: HashProviderInterface
let queueProvider: QueueProviderInterface
let createUserAuthenticateController: CreateUserAuthenticateController

describe('Controller - CreateUserAuthenticate', () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    userConfirmationCodesRepository = new InMemoryUserConfirmationCodesRepository()
    hashProvider = new FakeHashProvider()
    queueProvider = new FakeQueueProvider()

    const createUserAuthenticateUseCase = new CreateUserAuthenticateUseCase(
      usersRepository,
      userConfirmationCodesRepository,
      hashProvider,
      queueProvider
    )

    createUserAuthenticateController = new CreateUserAuthenticateController(
      createUserAuthenticateUseCase
    )
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const user = createFakeUser()

    await usersRepository.save(user)

    const request: HttpRequest = {
      body: {
        cpf: user.cpf,
        password: 'validpassword1',
      },
    }

    const response = await createUserAuthenticateController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const user = createFakeUser()

    const request: HttpRequest = {
      body: {
        cpf: user.cpf,
        password: 'validpassword1',
      },
    }

    const response = await createUserAuthenticateController.handle(request)

    expect(response.statusCode).toBe(401)
    expect(response.data).toBeInstanceOf(InvalidCredentialsError)
  })

  test('Deve obter erro ao receber um cpf inválido', async () => {
    const request: HttpRequest = {
      body: {
        cpf: 'invalid',
        password: 'validpassword1',
      },
    }

    const response = await createUserAuthenticateController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(InvalidCredentialsError)
  })

  test('Deve obter erro ao receber um password inválido', async () => {
    const user = createFakeUser()

    const request: HttpRequest = {
      body: {
        cpf: user.cpf,
        password: 'invalid',
      },
    }

    const response = await createUserAuthenticateController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(InvalidCredentialsError)
  })
})
