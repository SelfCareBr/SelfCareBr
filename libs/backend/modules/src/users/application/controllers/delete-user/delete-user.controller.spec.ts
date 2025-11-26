import { HttpRequest } from '@backend/shared/application'
import { NotFoundError } from '@backend/shared/errors'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { createFakeUser } from '../../../domain'
import { UsersRepositoryInterface } from '../../../domain/contracts'
import { DeleteUserUseCase } from '../../../domain/use-cases/delete-user'
import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { DeleteUserController } from './delete-user.controller'

let deleteUserController: DeleteUserController
let usersRepository: UsersRepositoryInterface

describe('Controller - DeleteUser', () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    const deleteUserUseCase = new DeleteUserUseCase(usersRepository)
    deleteUserController = new DeleteUserController(deleteUserUseCase)
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const request: HttpRequest = {
      params: {
        userId: user.id.value,
      },
    }

    const response = await deleteUserController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const user = createFakeUser()

    const request: HttpRequest = {
      params: {
        userId: user.id.value,
      },
    }

    const response = await deleteUserController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber id inválido', async () => {
    const request: HttpRequest = {
      params: {
        userId: 'invalidId',
      },
    }

    const response = await deleteUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
