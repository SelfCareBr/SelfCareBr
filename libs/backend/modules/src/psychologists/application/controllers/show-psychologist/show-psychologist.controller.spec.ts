import { HttpRequest } from '@backend/shared/application'
import { NotFoundError } from '@backend/shared/errors'
import { FakeStorageProvider, StorageProviderInterface } from '@backend/shared/providers'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { createFakePsychologist, PsychologistsRepositoryInterface } from '../../../domain'
import { ShowPsychologistUseCase } from '../../../domain/use-cases/show-psychologist'
import { InMemoryPsychologistsRepository } from '../../../infra/database/in-memory'
import { ShowPsychologistController } from './show-psychologist.controller'

let storageProvider: StorageProviderInterface
let showPsychologistController: ShowPsychologistController
let psychologistsRepository: PsychologistsRepositoryInterface

describe('Controller - ShowPsychologist', () => {
  beforeEach(() => {
    storageProvider = new FakeStorageProvider()
    psychologistsRepository = new InMemoryPsychologistsRepository()

    const showPsychologistUseCase = new ShowPsychologistUseCase(
      psychologistsRepository,
      storageProvider
    )

    showPsychologistController = new ShowPsychologistController(showPsychologistUseCase)
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const request: HttpRequest = {
      params: {
        psychologistId: psychologist.id.value,
      },
    }

    const response = await showPsychologistController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const psychologist = createFakePsychologist()

    const request: HttpRequest = {
      params: {
        psychologistId: psychologist.id.value,
      },
    }

    const response = await showPsychologistController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber um psychologistId inválido', async () => {
    const request: HttpRequest = {
      params: {
        psychologistId: 'invalid',
      },
    }

    const response = await showPsychologistController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
