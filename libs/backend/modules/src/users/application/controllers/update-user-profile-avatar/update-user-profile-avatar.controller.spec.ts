import { HttpRequest } from '@backend/shared/application'
import { NotFoundError } from '@backend/shared/errors'
import {
  FakeImageManipulationProvider,
  FakeStorageProvider,
  ImageManipulationProviderInterface,
  StorageProviderInterface,
} from '@backend/shared/providers'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { UpdateUserProfileAvatarController } from '.'
import {
  UsersRepositoryInterface,
  UpdateUserProfileAvatarUseCase,
  createFakeUser,
} from '../../../domain'
import { InMemoryUsersRepository } from '../../../infra/database/in-memory'

describe('Controller - UpdateUserProfileAvatar', () => {
  let storageProvider: StorageProviderInterface
  let imageManipulationProvider: ImageManipulationProviderInterface
  let usersRepository: UsersRepositoryInterface
  let updateUserProfileAvatarController: UpdateUserProfileAvatarController

  beforeEach(() => {
    storageProvider = new FakeStorageProvider()
    imageManipulationProvider = new FakeImageManipulationProvider()
    usersRepository = new InMemoryUsersRepository()

    const updateUserProfileAvatarUseCase = new UpdateUserProfileAvatarUseCase(
      usersRepository,
      storageProvider,
      imageManipulationProvider
    )

    updateUserProfileAvatarController = new UpdateUserProfileAvatarController(
      updateUserProfileAvatarUseCase
    )
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const user = createFakeUser()

    await usersRepository.save(user)

    const request: HttpRequest = {
      user: {
        id: user.id,
      },
      query: {
        rotation: 10,
      },
      file: {
        filename: 'sample-image.jpeg',
      },
    }

    const response = await updateUserProfileAvatarController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const user = createFakeUser()

    const request: HttpRequest = {
      user: {
        id: user.id,
      },
      query: {
        rotation: 10,
      },
      file: {
        filename: 'sample-image.jpeg',
      },
    }

    const response = await updateUserProfileAvatarController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber um filename inválido', async () => {
    const user = createFakeUser()

    const request: HttpRequest = {
      user: {
        id: user.id,
      },
      query: {
        rotation: 10,
      },
      file: {
        filename: 'invalid/name',
      },
    }

    const response = await updateUserProfileAvatarController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
