import { HttpRequest } from '@backend/shared/application'
import { AlreadyExistsError } from '@backend/shared/errors'
import {
  FakeHashProvider,
  FakeImageManipulationProvider,
  FakeStorageProvider,
  HashProviderInterface,
  ImageManipulationProviderInterface,
  StorageProviderInterface,
} from '@backend/shared/providers'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { InMemoryWalletsRepository } from '../../../../wallets/infra/database/in-memory'
import { createFakeUser } from '../../../domain'
import { UsersRepositoryInterface } from '../../../domain/contracts'
import { SignupUserUseCase } from '../../../domain/use-cases/signup-user'
import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { SignupUserController } from './signup-user.controller'

let signupUserController: SignupUserController
let usersRepository: UsersRepositoryInterface
let hashProvider: HashProviderInterface
let storageProvider: StorageProviderInterface
let imageManipulationProvider: ImageManipulationProviderInterface
let walletsRepository: InMemoryWalletsRepository

describe('Controller - SignupUser', () => {
  beforeEach(() => {
    hashProvider = new FakeHashProvider()
    storageProvider = new FakeStorageProvider()
    imageManipulationProvider = new FakeImageManipulationProvider()
    usersRepository = new InMemoryUsersRepository()
    walletsRepository = new InMemoryWalletsRepository()

    const signupUserUseCase = new SignupUserUseCase(
      usersRepository,
      walletsRepository,
      hashProvider,
      storageProvider,
      imageManipulationProvider
    )

    signupUserController = new SignupUserController(signupUserUseCase)
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const user = createFakeUser()

    const request: HttpRequest = {
      body: {
        name: user.name,
        cpf: user.cpf,
        phone: user.phone,
        email: user.email,
        password: 'validpassword1',
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await signupUserController.handle(request)

    expect(response.statusCode).toBe(201)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const request: HttpRequest = {
      body: {
        name: user.name,
        cpf: user.cpf,
        phone: user.phone,
        email: user.email,
        password: 'validpassword1',
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await signupUserController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(AlreadyExistsError)
  })

  test('Deve obter erro ao receber um name inválido', async () => {
    const user = createFakeUser()

    const request: HttpRequest = {
      body: {
        name: 'inval1d',
        cpf: user.cpf,
        phone: user.phone,
        email: user.email,
        password: 'validpassword1',
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await signupUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um cpf inválido', async () => {
    const user = createFakeUser()

    const request: HttpRequest = {
      body: {
        name: user.name,
        cpf: 'invalid',
        phone: user.phone,
        email: user.email,
        password: 'validpassword1',
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await signupUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um phone inválido', async () => {
    const user = createFakeUser()

    const request: HttpRequest = {
      body: {
        name: user.name,
        cpf: user.cpf,
        phone: 'invalid',
        email: user.email,
        password: 'validpassword1',
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await signupUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um password inválido', async () => {
    const user = createFakeUser()

    const request: HttpRequest = {
      body: {
        name: user.name,
        cpf: user.cpf,
        phone: user.phone,
        email: user.email,
        password: 'short',
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await signupUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um email inválido', async () => {
    const user = createFakeUser()

    const request: HttpRequest = {
      body: {
        name: user.name,
        cpf: user.cpf,
        phone: user.phone,
        email: 'invalid',
        password: 'validpassword1',
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await signupUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um filename inválido', async () => {
    const user = createFakeUser()

    const request: HttpRequest = {
      body: {
        name: user.name,
        cpf: user.cpf,
        phone: user.phone,
        email: user.email,
        password: 'validpassword1',
      },
      file: {
        filename: 'invalid/name',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await signupUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um rotation inválido', async () => {
    const user = createFakeUser()

    const request: HttpRequest = {
      body: {
        name: user.name,
        cpf: user.cpf,
        phone: user.phone,
        email: user.email,
        password: 'validpassword1',
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 'invalid',
      },
    }

    const response = await signupUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
