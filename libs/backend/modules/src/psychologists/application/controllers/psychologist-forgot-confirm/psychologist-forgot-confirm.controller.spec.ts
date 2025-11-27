import { HttpRequest } from '@backend/shared/application'
import { NotFoundError } from '@backend/shared/errors'
import { JsonWebTokenJwtProvider, JwtProviderInterface } from '@backend/shared/providers'
import {
  ConfirmationCodeObjectiveTypes,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import {
  PsychologistConfirmationCodesRepositoryInterface,
  PsychologistsRepositoryInterface,
} from '../../../domain/contracts/database/repositories'
import {
  createFakePsychologist,
  createFakePsychologistConfirmationCode,
} from '../../../domain/entities'
import { ConfirmationCodesPsychologistService } from '../../../domain/services'
import { PsychologistForgotConfirmUseCase } from '../../../domain/use-cases/psychologist-forgot-confirm'
import {
  InMemoryPsychologistConfirmationCodesRepository,
  InMemoryPsychologistsRepository,
} from '../../../infra/database/in-memory'
import { PsychologistForgotConfirmController } from './psychologist-forgot-confirm.controller'

describe('Controller - PsychologistForgotConfirm', () => {
  let jwtProvider: JwtProviderInterface
  let psychologistsRepository: PsychologistsRepositoryInterface
  let psychologistConfirmationCodesRepository: PsychologistConfirmationCodesRepositoryInterface
  let psychologistForgotConfirmController: PsychologistForgotConfirmController

  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()
    psychologistConfirmationCodesRepository = new InMemoryPsychologistConfirmationCodesRepository()
    jwtProvider = new JsonWebTokenJwtProvider()

    const confirmationCodesPsychologistService = new ConfirmationCodesPsychologistService(
      psychologistConfirmationCodesRepository
    )

    const psychologistConfirmUseCase = new PsychologistForgotConfirmUseCase(
      psychologistsRepository,
      jwtProvider,
      confirmationCodesPsychologistService
    )

    psychologistForgotConfirmController = new PsychologistForgotConfirmController(
      psychologistConfirmUseCase
    )
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const psychologist = createFakePsychologist({ phone: '5537996690461' })
    await psychologistsRepository.save(psychologist)

    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '123456',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })
    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    const request: HttpRequest = {
      body: {
        crp: psychologist.crp,
        confirmationCode: psychologistConfirmationCode.confirmationCode,
      },
    }

    const response = await psychologistForgotConfirmController.handle(request)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: '5537999999999',
      confirmationCode: '123456',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })

    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    const request: HttpRequest = {
      body: {
        crp: '06/123456',
        confirmationCode: '654321',
      },
    }

    const response = await psychologistForgotConfirmController.handle(request)

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('Deve obter erro ao receber um crp inválido', async () => {
    const request: HttpRequest = {
      body: {
        crp: 'invalid',
        confirmationCode: '123456',
      },
    }

    const response = await psychologistForgotConfirmController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve obter erro ao receber um confirmationCode inválido', async () => {
    const request: HttpRequest = {
      body: {
        crp: '06/123456',
        confirmationCode: 'invalid',
      },
    }

    const response = await psychologistForgotConfirmController.handle(request)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
