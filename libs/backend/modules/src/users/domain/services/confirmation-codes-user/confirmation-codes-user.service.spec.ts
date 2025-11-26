import { NotFoundError, ExpiredConfirmationCodeError, ListOfEntities } from '@backend/shared/errors'
import {
  ConfirmationCodeObjectiveTypes,
  ConfirmationCode,
  Phone,
  ObjectiveType,
} from '@backend/shared/value-objects'

import { InMemoryUserConfirmationCodesRepository } from '../../../infra/database/in-memory'
import { UserConfirmationCodesRepositoryInterface } from '../../contracts/database/repositories'
import { ConfirmationCodesUserService } from './confirmation-codes-user.service'

describe('Service - ConfirmationCodesUser', () => {
  let userConfirmationCodesRepository: UserConfirmationCodesRepositoryInterface
  let confirmationCodesUserService: ConfirmationCodesUserService

  beforeEach(() => {
    userConfirmationCodesRepository = new InMemoryUserConfirmationCodesRepository()
    confirmationCodesUserService = new ConfirmationCodesUserService(userConfirmationCodesRepository)
  })

  test('create', async () => {
    const phone = Phone.create('5537999999999').value as Phone
    const userConfirmationCode = await confirmationCodesUserService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

    await userConfirmationCodesRepository.create(userConfirmationCode)

    expect(userConfirmationCode.id).toBeDefined()
    expect(userConfirmationCode.confirmationCode).toHaveLength(6)
    expect(userConfirmationCode.phone).toEqual(phone.value)
    expect(userConfirmationCode.createdAt.value).toBeInstanceOf(Date)
    expect(userConfirmationCode.expiresAt).toBeInstanceOf(Date)
    expect(userConfirmationCode.objectiveType).toEqual(
      ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD
    )
  })

  test('create - deve deletar os anteriores confirmationCode relacionados com telefone em específico em caso de sucesso', async () => {
    const phone = Phone.create('5537999999999').value as Phone
    const userConfirmationCode1 = await confirmationCodesUserService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

    await userConfirmationCodesRepository.create(userConfirmationCode1)

    const userConfirmationCode2 = await confirmationCodesUserService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

    await userConfirmationCodesRepository.create(userConfirmationCode2)

    const userConfirmationCode3 = await confirmationCodesUserService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

    await userConfirmationCodesRepository.create(userConfirmationCode3)

    const userConfirmationCodes =
      await userConfirmationCodesRepository.findManyConfirmationCodesByPhone({
        filter: { phone },
      })
    expect(userConfirmationCodes).toHaveLength(1)
  })

  test('check', async () => {
    const phone = Phone.create('5537999999999').value as Phone
    const userConfirmationCode = await confirmationCodesUserService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

    await userConfirmationCodesRepository.create(userConfirmationCode)

    const result = await confirmationCodesUserService.check({
      confirmationCode: userConfirmationCode.props.confirmationCode,
      phone,
    })

    expect(result.isRight()).toBeTruthy()

    expect(userConfirmationCode).toEqual(result.value)
  })

  test('check - deve falhar caso o telefone do confirmationCode seja inexistente', async () => {
    const phone = Phone.create('5537999999999').value as Phone
    const userConfirmationCode = await confirmationCodesUserService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

    await userConfirmationCodesRepository.create(userConfirmationCode)

    const otherPhone = Phone.create('5537911111111').value as Phone
    const result = await confirmationCodesUserService.check({
      confirmationCode: userConfirmationCode.props.confirmationCode,
      phone: otherPhone,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(NotFoundError)
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.USER_CONFIRMATION_CODE))
  })

  test('check - deve falhar caso o código do confirmationCode seja inexistente', async () => {
    const phone = Phone.create('5537999999999').value as Phone

    const userConfirmationCode = await confirmationCodesUserService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

    await userConfirmationCodesRepository.create(userConfirmationCode)

    let codeConfirmation = '01010101'
    if (userConfirmationCode.confirmationCode === codeConfirmation) codeConfirmation = '01010102'

    const notOnDatabaseUserConfirmationCode = ConfirmationCode.create(codeConfirmation)
      .value as ConfirmationCode

    const result = await confirmationCodesUserService.check({
      confirmationCode: notOnDatabaseUserConfirmationCode,
      phone: phone,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(NotFoundError)
  })

  test('check - deve falhar caso o confirmationCode estiver expirado', async () => {
    jest.useFakeTimers().setSystemTime(new Date(2020, 1, 1))
    const phone = Phone.create('5537999999999').value as Phone
    const userConfirmationCode = await confirmationCodesUserService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

    await userConfirmationCodesRepository.create(userConfirmationCode)

    jest.useFakeTimers().setSystemTime(new Date(2020, 1, 3))
    const result = await confirmationCodesUserService.check({
      confirmationCode: userConfirmationCode.props.confirmationCode,
      phone,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ExpiredConfirmationCodeError)
  })
})
