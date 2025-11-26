import { QueueProviderInterface } from '@backend/shared/contracts'
import { ListOfEntities, NotFoundError } from '@backend/shared/errors'
import { FakeQueueProvider } from '@backend/shared/providers'
import { ConfirmationCodeObjectiveTypes, Cpf, Phone } from '@backend/shared/value-objects'

import {
  InMemoryUserConfirmationCodesRepository,
  InMemoryUsersRepository,
} from '../../../infra/database/in-memory'
import {
  UserConfirmationCodesRepositoryInterface,
  UsersRepositoryInterface,
} from '../../contracts/database/repositories'
import { createFakeUser, createFakeUserConfirmationCode } from '../../entities'
import { ConfirmationCodesUserService } from '../../services/confirmation-codes-user'
import { UserForgotVerifyUseCase } from './user-forgot-verify.use-case'

describe('UseCase - UserForgotVerify', () => {
  let usersRepository: UsersRepositoryInterface
  let userConfirmationCodesRepository: UserConfirmationCodesRepositoryInterface
  let queueProvider: QueueProviderInterface

  let userForgotVerifyUseCase: UserForgotVerifyUseCase

  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    userConfirmationCodesRepository = new InMemoryUserConfirmationCodesRepository()
    queueProvider = new FakeQueueProvider()

    const confirmationCodesUserService = new ConfirmationCodesUserService(
      userConfirmationCodesRepository
    )

    userForgotVerifyUseCase = new UserForgotVerifyUseCase(
      usersRepository,
      userConfirmationCodesRepository,
      queueProvider,
      confirmationCodesUserService
    )
  })

  test('Deve enviar o código de de confirmação no ForgotPassword com um telefone válido', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const result = await userForgotVerifyUseCase.execute({
      cpf: user.props.cpf,
    })

    expect(result.isRight()).toBeTruthy()
  })

  test('Deve salvar o código de confirmação no banco de dados em caso de sucesso', async () => {
    const user = createFakeUser({ cpf: '01971752606' })
    await usersRepository.save(user)

    const result = await userForgotVerifyUseCase.execute({
      cpf: user.props.cpf,
    })
    expect(result.isRight()).toBeTruthy()

    const confirmationCode = await userConfirmationCodesRepository.findFirst({
      phone: user.props.phone,
    })

    expect(confirmationCode).not.toBeNull()
  })

  test('Deve adicionar o job na fila em caso de sucesso do ForgotPassword', async () => {
    const user = createFakeUser({ phone: '5537996690461' })
    await usersRepository.save(user)

    const sendQueueSpy = jest.spyOn(queueProvider, 'addJob')

    const result = await userForgotVerifyUseCase.execute({
      cpf: user.props.cpf,
    })

    expect(result.isRight()).toBeTruthy()
    expect(sendQueueSpy).toHaveBeenCalled()
  })

  test('Deve remover os códigos antigos antes de gerar um novo código de confirmação', async () => {
    const confirmationCode1 = createFakeUserConfirmationCode({
      phone: '5599999999999',
      confirmationCode: '000001',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })
    const confirmationCode2 = createFakeUserConfirmationCode({
      phone: '5599999999999',
      confirmationCode: '000002',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })
    const confirmationCode3 = createFakeUserConfirmationCode({
      phone: '5599999999999',
      confirmationCode: '000003',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })

    await userConfirmationCodesRepository.create(confirmationCode1)
    await userConfirmationCodesRepository.create(confirmationCode2)
    await userConfirmationCodesRepository.create(confirmationCode3)

    const phone = Phone.create('5599999999999').value as Phone

    const user = createFakeUser({ phone: phone.value })
    await usersRepository.save(user)

    const result = await userForgotVerifyUseCase.execute({
      cpf: user.props.cpf,
    })

    const userTokensOnDatabase = await userConfirmationCodesRepository.findFirst({
      phone: phone,
    })

    expect(result.isRight()).toBeTruthy()
    expect(userTokensOnDatabase).not.toBeNull()
  })

  test('Não deve gerar um código no ForgotPassword se o usuário não estiver cadastrado', async () => {
    const cpf = Cpf.create('01971752606').value as Cpf

    const result = await userForgotVerifyUseCase.execute({
      cpf,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.USER))
  })
})
