import { NotFoundError, ExpiredConfirmationCodeError, ListOfEntities } from '@backend/shared/errors'
import {
  ConfirmationCodeObjectiveTypes,
  ConfirmationCode,
  Phone,
  ObjectiveType,
} from '@backend/shared/value-objects'

import { InMemoryPsychologistConfirmationCodesRepository } from '../../../infra'
import { PsychologistConfirmationCodesRepositoryInterface } from '../../contracts/database/repositories'
import { ConfirmationCodesPsychologistService } from './confirmation-codes-psychologist.service'

describe('Service - ConfirmationCodesPsychologist', () => {
  let psychologistConfirmationCodesRepository: PsychologistConfirmationCodesRepositoryInterface
  let confirmationCodesPsychologistService: ConfirmationCodesPsychologistService

  beforeEach(() => {
    psychologistConfirmationCodesRepository = new InMemoryPsychologistConfirmationCodesRepository()
    confirmationCodesPsychologistService = new ConfirmationCodesPsychologistService(
      psychologistConfirmationCodesRepository
    )
  })

  test('create', async () => {
    const phone = Phone.create('5537999999999').value as Phone
    const psychologistConfirmationCode = await confirmationCodesPsychologistService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    expect(psychologistConfirmationCode.id).toBeDefined()
    expect(psychologistConfirmationCode.confirmationCode).toHaveLength(6)
    expect(psychologistConfirmationCode.phone).toEqual(phone.value)
    expect(psychologistConfirmationCode.createdAt.value).toBeInstanceOf(Date)
    expect(psychologistConfirmationCode.expiresAt).toBeInstanceOf(Date)
    expect(psychologistConfirmationCode.objectiveType).toEqual(
      ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD
    )
  })

  test('create - deve deletar os anteriores confirmationCode relacionados com telefone em específico em caso de sucesso', async () => {
    const phone = Phone.create('5537999999999').value as Phone
    const psychologistConfirmationCode1 = await confirmationCodesPsychologistService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode1)

    const psychologistConfirmationCode2 = await confirmationCodesPsychologistService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode2)

    const psychologistConfirmationCode3 = await confirmationCodesPsychologistService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode3)

    const psychologistConfirmationCodes =
      await psychologistConfirmationCodesRepository.findManyConfirmationCodesByPhone({
        filter: { phone },
      })
    expect(psychologistConfirmationCodes).toHaveLength(1)
  })

  test('check', async () => {
    const phone = Phone.create('5537999999999').value as Phone
    const psychologistConfirmationCode = await confirmationCodesPsychologistService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    const result = await confirmationCodesPsychologistService.check({
      confirmationCode: psychologistConfirmationCode.props.confirmationCode,
      phone,
    })

    expect(result.isRight()).toBeTruthy()

    expect(psychologistConfirmationCode).toEqual(result.value)
  })

  test('check - deve falhar caso o telefone do confirmationCode seja inexistente', async () => {
    const phone = Phone.create('5537999999999').value as Phone
    const psychologistConfirmationCode = await confirmationCodesPsychologistService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    const otherPhone = Phone.create('5537911111111').value as Phone
    const result = await confirmationCodesPsychologistService.check({
      confirmationCode: psychologistConfirmationCode.props.confirmationCode,
      phone: otherPhone,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(NotFoundError)
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.PSYCHOLOGIST_CONFIRMATION_CODE))
  })

  test('check - deve falhar caso o código do confirmationCode seja inexistente', async () => {
    const phone = Phone.create('5537999999999').value as Phone

    const psychologistConfirmationCode = await confirmationCodesPsychologistService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    let codeConfirmation = '01010101'
    if (psychologistConfirmationCode.confirmationCode === codeConfirmation)
      codeConfirmation = '01010102'

    const notOnDatabasePsychologistConfirmationCode = ConfirmationCode.create(codeConfirmation)
      .value as ConfirmationCode

    const result = await confirmationCodesPsychologistService.check({
      confirmationCode: notOnDatabasePsychologistConfirmationCode,
      phone: phone,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(NotFoundError)
  })

  test('check - deve falhar caso o confirmationCode estiver expirado', async () => {
    jest.useFakeTimers().setSystemTime(new Date(2020, 1, 1))
    const phone = Phone.create('5537999999999').value as Phone
    const psychologistConfirmationCode = await confirmationCodesPsychologistService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    jest.useFakeTimers().setSystemTime(new Date(2020, 1, 3))
    const result = await confirmationCodesPsychologistService.check({
      confirmationCode: psychologistConfirmationCode.props.confirmationCode,
      phone,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ExpiredConfirmationCodeError)
  })
})
