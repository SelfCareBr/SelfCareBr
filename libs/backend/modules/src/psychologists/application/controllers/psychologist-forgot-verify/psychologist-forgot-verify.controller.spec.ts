import { HttpRequest } from '@backend/shared/application'
import { QueueProviderInterface } from '@backend/shared/contracts'
import { NotFoundError } from '@backend/shared/errors'
import { FakeQueueProvider } from '@backend/shared/providers'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  PsychologistConfirmationCodesRepositoryInterface,
  PsychologistsRepositoryInterface,
} from '../../../domain/contracts/database/repositories'
import { createFakePsychologist } from '../../../domain/entities'
import { ConfirmationCodesPsychologistService } from '../../../domain/services'
import { PsychologistForgotVerifyUseCase } from '../../../domain/use-cases/psychologist-forgot-verify'
import {
  InMemoryPsychologistConfirmationCodesRepository,
  InMemoryPsychologistsRepository,
} from '../../../infra/database/in-memory'
import { PsychologistForgotVerifyController } from './psychologist-forgot-verify.controller'

describe('Controller - PsychologistForgotVerify', () => {
  let psychologistsRepository: PsychologistsRepositoryInterface
  let psychologistConfirmationCodesRepository: PsychologistConfirmationCodesRepositoryInterface
  let queueProvider: QueueProviderInterface
  let psychologistForgotVerifyController: PsychologistForgotVerifyController

  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()
    psychologistConfirmationCodesRepository = new InMemoryPsychologistConfirmationCodesRepository()

    queueProvider = new FakeQueueProvider()

    const confirmationCodesPsychologistService = new ConfirmationCodesPsychologistService(
      psychologistConfirmationCodesRepository
    )

    const psychologistForgotVerifyUseCase = new PsychologistForgotVerifyUseCase(
      psychologistsRepository,
      psychologistConfirmationCodesRepository,
      queueProvider,

      confirmationCodesPsychologistService
    )

    psychologistForgotVerifyController = new PsychologistForgotVerifyController(
      psychologistForgotVerifyUseCase
    )
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const psychologist = createFakePsychologist({ crp: '06/12345' })
    await psychologistsRepository.save(psychologist)

    const request: HttpRequest = {
      body: {
        crp: '06/12345',
      },
    }

    const response = await psychologistForgotVerifyController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const request: HttpRequest = {
      body: {
        crp: '06/12345',
      },
    }

    const response = await psychologistForgotVerifyController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber um crp inválido', async () => {
    const request: HttpRequest = {
      body: {
        crp: 'invalid',
      },
    }

    const response = await psychologistForgotVerifyController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
