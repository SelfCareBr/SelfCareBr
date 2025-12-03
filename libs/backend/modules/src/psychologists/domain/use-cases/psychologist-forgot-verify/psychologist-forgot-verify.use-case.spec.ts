import { QueueProviderInterface } from '@backend/shared/contracts'
import { ListOfEntities, NotFoundError } from '@backend/shared/errors'
import { FakeQueueProvider } from '@backend/shared/providers'
import { ConfirmationCodeObjectiveTypes, Crp, Phone } from '@backend/shared/value-objects'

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
import { PsychologistForgotVerifyUseCase } from './psychologist-forgot-verify.use-case'

describe('UseCase - PsychologistForgotVerify', () => {
  let psychologistsRepository: PsychologistsRepositoryInterface
  let psychologistConfirmationCodesRepository: PsychologistConfirmationCodesRepositoryInterface
  let queueProvider: QueueProviderInterface

  let psychologistForgotVerifyUseCase: PsychologistForgotVerifyUseCase

  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()
    psychologistConfirmationCodesRepository = new InMemoryPsychologistConfirmationCodesRepository()
    queueProvider = new FakeQueueProvider()

    const confirmationCodesPsychologistService = new ConfirmationCodesPsychologistService(
      psychologistConfirmationCodesRepository
    )

    psychologistForgotVerifyUseCase = new PsychologistForgotVerifyUseCase(
      psychologistsRepository,
      psychologistConfirmationCodesRepository,
      queueProvider,
      confirmationCodesPsychologistService
    )
  })

  test('Deve enviar o código de de confirmação no ForgotPassword com um telefone válido', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const result = await psychologistForgotVerifyUseCase.execute({
      crp: psychologist.props.crp,
    })

    expect(result.isRight()).toBeTruthy()
  })

  test('Deve salvar o código de confirmação no banco de dados em caso de sucesso', async () => {
    const psychologist = createFakePsychologist({ crp: '01971752606' })
    await psychologistsRepository.save(psychologist)

    const result = await psychologistForgotVerifyUseCase.execute({
      crp: psychologist.props.crp,
    })
    expect(result.isRight()).toBeTruthy()

    const confirmationCode = await psychologistConfirmationCodesRepository.findFirst({
      phone: psychologist.props.phone,
    })

    expect(confirmationCode).not.toBeNull()
  })

  test('Deve adicionar o job na fila em caso de sucesso do ForgotPassword', async () => {
    const psychologist = createFakePsychologist({ phone: '5537996690461' })
    await psychologistsRepository.save(psychologist)

    const sendQueueSpy = jest.spyOn(queueProvider, 'addJob')

    const result = await psychologistForgotVerifyUseCase.execute({
      crp: psychologist.props.crp,
    })

    expect(result.isRight()).toBeTruthy()
    expect(sendQueueSpy).toHaveBeenCalled()
  })

  test('Deve remover os códigos antigos antes de gerar um novo código de confirmação', async () => {
    const confirmationCode1 = createFakePsychologistConfirmationCode({
      phone: '5599999999999',
      confirmationCode: '000001',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })
    const confirmationCode2 = createFakePsychologistConfirmationCode({
      phone: '5599999999999',
      confirmationCode: '000002',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })
    const confirmationCode3 = createFakePsychologistConfirmationCode({
      phone: '5599999999999',
      confirmationCode: '000003',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })

    await psychologistConfirmationCodesRepository.create(confirmationCode1)
    await psychologistConfirmationCodesRepository.create(confirmationCode2)
    await psychologistConfirmationCodesRepository.create(confirmationCode3)

    const phone = Phone.create('5599999999999').value as Phone

    const psychologist = createFakePsychologist({ phone: phone.value })
    await psychologistsRepository.save(psychologist)

    const result = await psychologistForgotVerifyUseCase.execute({
      crp: psychologist.props.crp,
    })

    const psychologistTokensOnDatabase = await psychologistConfirmationCodesRepository.findFirst({
      phone: phone,
    })

    expect(result.isRight()).toBeTruthy()
    expect(psychologistTokensOnDatabase).not.toBeNull()
  })

  test('Não deve gerar um código no ForgotPassword se o psicólogo não estiver cadastrado', async () => {
    const crp = Crp.create('01971752606').value as Crp

    const result = await psychologistForgotVerifyUseCase.execute({
      crp,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.PSYCHOLOGIST))
  })
})
