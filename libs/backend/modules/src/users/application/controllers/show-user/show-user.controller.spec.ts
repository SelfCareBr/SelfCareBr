import { HttpRequest } from '@backend/shared/application'
import { NotFoundError } from '@backend/shared/errors'
import { FakeStorageProvider, StorageProviderInterface } from '@backend/shared/providers'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { ConsultationsRepositoryInterface } from '../../../../consultations/domain/contracts/database/repositories'
import { InMemoryConsultationsRepository } from '../../../../consultations/infra/database/in-memory'
import { InMemoryPsychologistsRepository } from '../../../../psychologists/infra/database/in-memory'
import { createFakeUser } from '../../../domain'
import { UsersRepositoryInterface } from '../../../domain/contracts'
import { ShowUserUseCase } from '../../../domain/use-cases/show-user'
import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { ShowUserController } from './show-user.controller'

let storageProvider: StorageProviderInterface
let showUserController: ShowUserController
let usersRepository: UsersRepositoryInterface
let consultationsRepository: ConsultationsRepositoryInterface
let psychologistsRepository: InMemoryPsychologistsRepository

describe('Controller - ShowUser', () => {
  beforeEach(() => {
    storageProvider = new FakeStorageProvider()
    usersRepository = new InMemoryUsersRepository()
    consultationsRepository = new InMemoryConsultationsRepository()
    psychologistsRepository = new InMemoryPsychologistsRepository()

    const showUserUseCase = new ShowUserUseCase(
      usersRepository,
      consultationsRepository,
      psychologistsRepository,
      storageProvider
    )

    showUserController = new ShowUserController(showUserUseCase)
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const request: HttpRequest = {
      params: {
        userId: user.id.value,
      },
    }

    const response = await showUserController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const user = createFakeUser()

    const request: HttpRequest = {
      params: {
        userId: user.id.value,
      },
    }

    const response = await showUserController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber um userId inválido', async () => {
    const request: HttpRequest = {
      params: {
        userId: 'invalid',
      },
    }

    const response = await showUserController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
