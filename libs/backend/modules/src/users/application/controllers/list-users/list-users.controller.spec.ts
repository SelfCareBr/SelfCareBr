import { FakeStorageProvider } from '@backend/shared/providers'

import { UsersRepositoryInterface, ListUsersUseCase } from '../../../'
import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { ListUsersController } from './list-users.controller'

describe('Controller - ListUsers', () => {
  let listUsersController: ListUsersController

  let usersRepository: UsersRepositoryInterface

  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()

    const storageProvider = new FakeStorageProvider()
    const listCitiesUseCase = new ListUsersUseCase(usersRepository, storageProvider)

    listUsersController = new ListUsersController(listCitiesUseCase)
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const response = await listUsersController.handle()

    expect(response.statusCode).toBe(200)
  })
})
