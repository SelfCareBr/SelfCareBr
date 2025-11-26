import { HttpRequest } from '@backend/shared/application'
import { NotFoundError } from '@backend/shared/errors'
import { HashProviderInterface, FakeHashProvider } from '@backend/shared/providers'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { createFakeUser } from '../../../domain'
import { UsersRepositoryInterface } from '../../../domain/contracts'
import { UpdateUserProfilePasswordUseCase } from '../../../domain/use-cases/update-user-profile-password'
import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { UpdateUserProfilePasswordController } from './update-user-profile-password.controller'

describe('Controller - UpdateUserProfilePassword', () => {
  let usersRepository: UsersRepositoryInterface
  let hashProvider: HashProviderInterface
  let updateUserProfilePasswordController: UpdateUserProfilePasswordController

  beforeEach(async () => {
    usersRepository = new InMemoryUsersRepository()
    hashProvider = new FakeHashProvider()
    const updateUserProfilePasswordUseCase = new UpdateUserProfilePasswordUseCase(
      usersRepository,
      hashProvider
    )

    updateUserProfilePasswordController = new UpdateUserProfilePasswordController(
      updateUserProfilePasswordUseCase
    )
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const user = createFakeUser()

    await usersRepository.save(user)

    const request: HttpRequest = {
      user: {
        id: user.id,
      },
      body: {
        password: 'newpassword123',
      },
    }

    const response = await updateUserProfilePasswordController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const user = createFakeUser()

    const request: HttpRequest = {
      user: {
        id: user.id,
      },
      body: {
        password: 'newpassword123',
      },
    }

    const response = await updateUserProfilePasswordController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber um newPassword inválido', async () => {
    const user = createFakeUser()

    const request: HttpRequest = {
      user: {
        id: user.id,
      },
      body: {
        password: 'invalid',
      },
    }

    const response = await updateUserProfilePasswordController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
