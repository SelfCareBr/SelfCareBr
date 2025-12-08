import { FakeStorageProvider } from '@backend/shared/providers'

import {
  PsychologistsRepositoryInterface,
  ListPsychologistsUseCase,
  PsychologistReviewsRepositoryInterface,
} from '../../..'
import {
  InMemoryPsychologistReviewsRepository,
  InMemoryPsychologistsRepository,
} from '../../../infra/database/in-memory'
import { ListPsychologistsController } from './list-psychologists.controller'

describe('Controller - ListPsychologists', () => {
  let listPsychologistsController: ListPsychologistsController

  let psychologistsRepository: PsychologistsRepositoryInterface
  let reviewsRepository: PsychologistReviewsRepositoryInterface

  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()
    reviewsRepository = new InMemoryPsychologistReviewsRepository()

    const storageProvider = new FakeStorageProvider()
    const listCitiesUseCase = new ListPsychologistsUseCase(
      psychologistsRepository,
      reviewsRepository,
      storageProvider
    )

    listPsychologistsController = new ListPsychologistsController(listCitiesUseCase)
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const response = await listPsychologistsController.handle()

    expect(response.statusCode).toBe(200)
  })
})
