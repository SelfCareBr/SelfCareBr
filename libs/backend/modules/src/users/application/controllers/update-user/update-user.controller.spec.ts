import { HttpRequest } from '@backend/shared/application'
import { NotFoundError } from '@backend/shared/errors'
import {
  FakeImageManipulationProvider,
  FakeStorageProvider,
  ImageManipulationProviderInterface,
  StorageProviderInterface,
} from '@backend/shared/providers'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { createFakeUser } from '../../../domain'
import { UsersRepositoryInterface } from '../../../domain/contracts'
import { UpdateUserUseCase } from '../../../domain/use-cases/update-user'
import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { UpdateUserController } from './update-user.controller'

let updateUserController: UpdateUserController
let usersRepository: UsersRepositoryInterface
let storageProvider: StorageProviderInterface
let imageManipulationProvider: ImageManipulationProviderInterface

describe('Controller - UpdateUser', () => {
  beforeEach(() => {
    storageProvider = new FakeStorageProvider()
    imageManipulationProvider = new FakeImageManipulationProvider()
    usersRepository = new InMemoryUsersRepository()

    const updateUserUseCase = new UpdateUserUseCase(
      usersRepository,
      storageProvider,
      imageManipulationProvider
    )

    updateUserController = new UpdateUserController(updateUserUseCase)
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const request: HttpRequest = {
      body: {
        name: 'John Doe',
        cpf: '58137250085',
        phone: '5537988888888',
        email: 'valid@mail.com',
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      params: {
        userId: user.id.value,
      },
    }

    const response = await updateUserController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const user = createFakeUser()

    const request: HttpRequest = {
      body: {
        name: 'John Doe',
        cpf: '58137250085',
        phone: '5537988888888',
        email: 'valid@mail.com',
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      params: {
        userId: user.id.value,
      },
    }

    const response = await updateUserController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber um name inválido', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const request: HttpRequest = {
      body: {
        name: 'inval1d',
        cpf: '58137250085',
        phone: '5537988888888',
        email: 'valid@mail.com',
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      params: {
        userId: user.id.value,
      },
    }

    const response = await updateUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um cpf inválido', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const request: HttpRequest = {
      body: {
        name: 'John Doe',
        cpf: 'invalid',
        phone: '5537988888888',
        email: 'valid@mail.com',
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      params: {
        userId: user.id.value,
      },
    }

    const response = await updateUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um telefone inválido', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const request: HttpRequest = {
      body: {
        name: 'John Doe',
        cpf: '58137250085',
        phone: 'invalid',
        email: 'valid@mail.com',
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      params: {
        userId: user.id.value,
      },
    }

    const response = await updateUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um email inválido', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const request: HttpRequest = {
      body: {
        name: 'John Doe',
        cpf: '58137250085',
        phone: '5537988888888',
        email: 'invalid',
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      params: {
        userId: user.id.value,
      },
    }

    const response = await updateUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um filename inválido', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const request: HttpRequest = {
      body: {
        name: 'John Doe',
        cpf: '58137250085',
        phone: '5537988888888',
        email: 'valid@mail.com',
      },
      file: {
        filename: 'sample/image.jpeg',
      },
      params: {
        userId: user.id.value,
      },
    }

    const response = await updateUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
