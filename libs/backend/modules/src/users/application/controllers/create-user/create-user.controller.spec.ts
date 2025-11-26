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

import { createFakeUser } from '../../../domain'
import { UsersRepositoryInterface } from '../../../domain/contracts'
import { CreateUserUseCase } from '../../../domain/use-cases/create-user'
import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { CreateUserController } from './create-user.controller'

let createUserController: CreateUserController
let usersRepository: UsersRepositoryInterface
let hashProvider: HashProviderInterface
let storageProvider: StorageProviderInterface
let imageManipulationProvider: ImageManipulationProviderInterface

describe('Controller - CreateUser', () => {
  beforeEach(() => {
    hashProvider = new FakeHashProvider()
    storageProvider = new FakeStorageProvider()
    imageManipulationProvider = new FakeImageManipulationProvider()
    usersRepository = new InMemoryUsersRepository()

    const createUserUseCase = new CreateUserUseCase(
      usersRepository,
      hashProvider,
      storageProvider,
      imageManipulationProvider
    )

    createUserController = new CreateUserController(createUserUseCase)
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const createdByUser = createFakeUser({ cpf: '69004136096', phone: '5537991919090' })
    await usersRepository.save(createdByUser)

    const user = createFakeUser()

    const request: HttpRequest = {
      user: {
        id: createdByUser.id,
      },
      body: {
        name: user.name,
        cpf: user.cpf,
        phone: user.phone,
        email: user.email,
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await createUserController.handle(request)

    expect(response.statusCode).toBe(201)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const createdByUser = createFakeUser({ cpf: '69004136096', phone: '5537991919090' })
    await usersRepository.save(createdByUser)

    const user = createFakeUser()
    await usersRepository.save(user)

    const request: HttpRequest = {
      user: {
        id: createdByUser.id,
      },
      body: {
        name: user.name,
        cpf: user.cpf,
        phone: user.phone,
        email: user.email,
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await createUserController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(AlreadyExistsError)
  })

  test('Deve obter erro ao receber um name inválido', async () => {
    const createdByUser = createFakeUser({ cpf: '69004136096', phone: '5537991919090' })
    await usersRepository.save(createdByUser)

    const user = createFakeUser()

    const request: HttpRequest = {
      user: {
        id: createdByUser.id,
      },
      body: {
        name: 'inval1d',
        cpf: user.cpf,
        phone: user.phone,
        email: user.email,
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await createUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um cpf inválido', async () => {
    const createdByUser = createFakeUser({ cpf: '69004136096', phone: '5537991919090' })
    await usersRepository.save(createdByUser)

    const user = createFakeUser()

    const request: HttpRequest = {
      user: {
        id: createdByUser.id,
      },
      body: {
        name: user.name,
        cpf: 'invalid',
        phone: user.phone,
        email: user.email,
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await createUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um phone inválido', async () => {
    const createdByUser = createFakeUser({ cpf: '69004136096', phone: '5537991919090' })
    await usersRepository.save(createdByUser)

    const user = createFakeUser()

    const request: HttpRequest = {
      user: {
        id: createdByUser.id,
      },
      body: {
        name: user.name,
        cpf: user.cpf,
        phone: 'invalid',
        email: user.email,
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await createUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um email inválido', async () => {
    const createdByUser = createFakeUser({ cpf: '69004136096', phone: '5537991919090' })
    await usersRepository.save(createdByUser)

    const user = createFakeUser()

    const request: HttpRequest = {
      user: {
        id: createdByUser.id,
      },
      body: {
        name: user.name,
        cpf: user.cpf,
        phone: user.phone,
        email: 'invalid',
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await createUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um filename inválido', async () => {
    const createdByUser = createFakeUser({ cpf: '69004136096', phone: '5537991919090' })
    await usersRepository.save(createdByUser)

    const user = createFakeUser()

    const request: HttpRequest = {
      user: {
        id: createdByUser.id,
      },
      body: {
        name: user.name,
        cpf: user.cpf,
        phone: user.phone,
        email: user.email,
      },
      file: {
        filename: 'invalid/name',
      },
      query: {
        rotation: 10,
      },
    }

    const response = await createUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um rotation inválido', async () => {
    const createdByUser = createFakeUser({ cpf: '69004136096', phone: '5537991919090' })
    await usersRepository.save(createdByUser)

    const user = createFakeUser()

    const request: HttpRequest = {
      user: {
        id: createdByUser.id,
      },
      body: {
        name: user.name,
        cpf: user.cpf,
        phone: user.phone,
        email: user.email,
      },
      file: {
        filename: 'sample-image.jpeg',
      },
      query: {
        rotation: 'invalid',
      },
    }

    const response = await createUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
