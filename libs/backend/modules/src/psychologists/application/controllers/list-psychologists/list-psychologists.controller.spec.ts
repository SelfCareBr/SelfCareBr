import { FakeStorageProvider } from '@backend/shared/providers'

import { PsychologistsRepositoryInterface, ListPsychologistsUseCase } from '../../..'
import { InMemoryPsychologistsRepository } from '../../../infra/database/in-memory'
import { ListPsychologistsController } from './list-psychologists.controller'

describe('Controller - ListPsychologists', () => {
  let listPsychologistsController: ListPsychologistsController

  let psychologistsRepository: PsychologistsRepositoryInterface

  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()

    const storageProvider = new FakeStorageProvider()
    const listCitiesUseCase = new ListPsychologistsUseCase(psychologistsRepository, storageProvider)

    listPsychologistsController = new ListPsychologistsController(listCitiesUseCase)
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const response = await listPsychologistsController.handle()

    expect(response.statusCode).toBe(200)
  })
})
