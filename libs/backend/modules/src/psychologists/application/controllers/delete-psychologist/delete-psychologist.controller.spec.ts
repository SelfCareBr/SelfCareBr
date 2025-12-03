import { HttpRequest } from '@backend/shared/application'
import { NotFoundError } from '@backend/shared/errors'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { createFakePsychologist } from '../../../domain'
import { PsychologistsRepositoryInterface } from '../../../domain'
import { DeletePsychologistUseCase } from '../../../domain/use-cases/delete-psychologist'
import { InMemoryPsychologistsRepository } from '../../../infra/database/in-memory'
import { DeletePsychologistController } from './delete-psychologist.controller'

let deletePsychologistController: DeletePsychologistController
let psychologistsRepository: PsychologistsRepositoryInterface

describe('Controller - DeletePsychologist', () => {
  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()
    const deletePsychologistUseCase = new DeletePsychologistUseCase(psychologistsRepository)
    deletePsychologistController = new DeletePsychologistController(deletePsychologistUseCase)
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const request: HttpRequest = {
      params: {
        psychologistId: psychologist.id.value,
      },
    }

    const response = await deletePsychologistController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const psychologist = createFakePsychologist()

    const request: HttpRequest = {
      params: {
        psychologistId: psychologist.id.value,
      },
    }

    const response = await deletePsychologistController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber id inválido', async () => {
    const request: HttpRequest = {
      params: {
        psychologistId: 'invalidId',
      },
    }

    const response = await deletePsychologistController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
