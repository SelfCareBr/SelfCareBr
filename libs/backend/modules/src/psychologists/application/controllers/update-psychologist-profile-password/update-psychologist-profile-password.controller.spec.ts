import { HttpRequest } from '@backend/shared/application'
import { NotFoundError } from '@backend/shared/errors'
import { HashProviderInterface, FakeHashProvider } from '@backend/shared/providers'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { createFakePsychologist, PsychologistsRepositoryInterface } from '../../../domain'
import { UpdatePsychologistProfilePasswordUseCase } from '../../../domain/use-cases/update-psychologist-profile-password'
import { InMemoryPsychologistsRepository } from '../../../infra/database/in-memory'
import { UpdatePsychologistProfilePasswordController } from './update-psychologist-profile-password.controller'

describe('Controller - UpdatePsychologistProfilePassword', () => {
  let psychologistsRepository: PsychologistsRepositoryInterface
  let hashProvider: HashProviderInterface
  let updatePsychologistProfilePasswordController: UpdatePsychologistProfilePasswordController

  beforeEach(async () => {
    psychologistsRepository = new InMemoryPsychologistsRepository()
    hashProvider = new FakeHashProvider()
    const updatePsychologistProfilePasswordUseCase = new UpdatePsychologistProfilePasswordUseCase(
      psychologistsRepository,
      hashProvider
    )

    updatePsychologistProfilePasswordController = new UpdatePsychologistProfilePasswordController(
      updatePsychologistProfilePasswordUseCase
    )
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const psychologist = createFakePsychologist()

    await psychologistsRepository.save(psychologist)

    const request: HttpRequest = {
      user: {
        id: psychologist.id,
      },
      body: {
        password: 'newpassword123',
      },
    }

    const response = await updatePsychologistProfilePasswordController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const psychologist = createFakePsychologist()

    const request: HttpRequest = {
      user: {
        id: psychologist.id,
      },
      body: {
        password: 'newpassword123',
      },
    }

    const response = await updatePsychologistProfilePasswordController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber um newPassword inválido', async () => {
    const psychologist = createFakePsychologist()

    const request: HttpRequest = {
      user: {
        id: psychologist.id,
      },
      body: {
        password: 'invalid',
      },
    }

    const response = await updatePsychologistProfilePasswordController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
