import { NotFoundError, ExpiredConfirmationCodeError, ListOfEntities } from '@backend/shared/errors'
import { JwtProviderInterface, JsonWebTokenJwtProvider } from '@backend/shared/providers'
import { ConfirmationCode, ConfirmationCodeObjectiveTypes } from '@backend/shared/value-objects'

import {
  InMemoryPsychologistConfirmationCodesRepository,
  InMemoryPsychologistsRepository,
} from '../../../infra/database/in-memory'
import {
  PsychologistConfirmationCodesRepositoryInterface,
  PsychologistsRepositoryInterface,
} from '../../contracts/database/repositories'
import { createFakePsychologist, createFakePsychologistConfirmationCode } from '../../entities'
import { ConfirmationCodesPsychologistService } from '../../services/confirmation-codes-psychologist'
import { PsychologistForgotConfirmUseCase } from './psychologist-forgot-confirm.use-case'

describe('UseCase - PsychologistForgotConfirm', () => {
  let jwtProvider: JwtProviderInterface
  let psychologistsRepository: PsychologistsRepositoryInterface
  let psychologistConfirmationCodesRepository: PsychologistConfirmationCodesRepositoryInterface
  let psychologistForgotConfirmUseCase: PsychologistForgotConfirmUseCase

  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()
    psychologistConfirmationCodesRepository = new InMemoryPsychologistConfirmationCodesRepository()
    jwtProvider = new JsonWebTokenJwtProvider()
    const confirmationCodesPsychologistService = new ConfirmationCodesPsychologistService(
      psychologistConfirmationCodesRepository
    )

    psychologistForgotConfirmUseCase = new PsychologistForgotConfirmUseCase(
      psychologistsRepository,
      jwtProvider,
      confirmationCodesPsychologistService
    )
  })

  test('Deve ser possível confirmar o código no ForgotPassword usando o crp', async () => {
    const psychologist = createFakePsychologist({ phone: '5537996690461' })

    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '123456',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })

    await psychologistsRepository.save(psychologist)
    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    const confirmationCode = ConfirmationCode.create('123456').value as ConfirmationCode

    const result = await psychologistForgotConfirmUseCase.execute({
      crp: psychologist.props.crp,
      confirmationCode,
    })

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toBeDefined()
  })

  test('Deve remover os códigos de confirmação do bd em caso de sucesso', async () => {
    const psychologist = createFakePsychologist({ phone: '5537996690461' })

    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '123456',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })

    await psychologistsRepository.save(psychologist)
    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    const confirmationCode = ConfirmationCode.create('123456').value as ConfirmationCode

    const result = await psychologistForgotConfirmUseCase.execute({
      crp: psychologist.props.crp,
      confirmationCode,
    })

    const psychologistConfirmationCodeOnDatabase =
      await psychologistConfirmationCodesRepository.findFirst({
        phone: psychologist.props.phone,
      })

    expect(result.isRight()).toBeTruthy()
    expect(psychologistConfirmationCodeOnDatabase).toEqual(null)
  })

  test('Não deve ser possível recuperar senha do psicólogo enviando um código expirado', async () => {
    jest.useFakeTimers().setSystemTime(new Date(2020, 1, 1))

    const psychologist = createFakePsychologist({ phone: '5535999999999' })
    await psychologistsRepository.save(psychologist)

    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '123456',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })
    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    jest.useFakeTimers().setSystemTime(new Date(2020, 1, 3))

    const result = await psychologistForgotConfirmUseCase.execute({
      crp: psychologist.props.crp,
      confirmationCode: psychologistConfirmationCode.props.confirmationCode,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ExpiredConfirmationCodeError)
  })

  test('Não deve ser possível recuperar a senha de um psicólogo inexistente', async () => {
    const psychologist = createFakePsychologist({ phone: '5537996690461' })

    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: '5535999999999',
      confirmationCode: '123456',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })

    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    const confirmationCode = ConfirmationCode.create('123456').value as ConfirmationCode

    const result = await psychologistForgotConfirmUseCase.execute({
      crp: psychologist.props.crp,
      confirmationCode,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(NotFoundError)
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.PSYCHOLOGIST))
  })
})
