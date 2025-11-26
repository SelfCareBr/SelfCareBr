import { NotFoundError, ExpiredConfirmationCodeError, ListOfEntities } from '@backend/shared/errors'
import { JwtProviderInterface, JsonWebTokenJwtProvider } from '@backend/shared/providers'
import { ConfirmationCode, ConfirmationCodeObjectiveTypes } from '@backend/shared/value-objects'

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
import { UserForgotConfirmUseCase } from './user-forgot-confirm.use-case'

describe('UseCase - UserForgotConfirm', () => {
  let jwtProvider: JwtProviderInterface
  let usersRepository: UsersRepositoryInterface
  let userConfirmationCodesRepository: UserConfirmationCodesRepositoryInterface
  let userForgotConfirmUseCase: UserForgotConfirmUseCase

  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    userConfirmationCodesRepository = new InMemoryUserConfirmationCodesRepository()
    jwtProvider = new JsonWebTokenJwtProvider()
    const confirmationCodesUserService = new ConfirmationCodesUserService(
      userConfirmationCodesRepository
    )

    userForgotConfirmUseCase = new UserForgotConfirmUseCase(
      usersRepository,
      jwtProvider,
      confirmationCodesUserService
    )
  })

  test('Deve ser possível confirmar o código no ForgotPassword usando o cpf', async () => {
    const user = createFakeUser({ phone: '5537996690461' })

    const userConfirmationCode = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '123456',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })

    await usersRepository.save(user)
    await userConfirmationCodesRepository.create(userConfirmationCode)

    const confirmationCode = ConfirmationCode.create('123456').value as ConfirmationCode

    const result = await userForgotConfirmUseCase.execute({
      cpf: user.props.cpf,
      confirmationCode,
    })

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toBeDefined()
  })

  test('Deve remover os códigos de confirmação do bd em caso de sucesso', async () => {
    const user = createFakeUser({ phone: '5537996690461' })

    const userConfirmationCode = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '123456',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })

    await usersRepository.save(user)
    await userConfirmationCodesRepository.create(userConfirmationCode)

    const confirmationCode = ConfirmationCode.create('123456').value as ConfirmationCode

    const result = await userForgotConfirmUseCase.execute({
      cpf: user.props.cpf,
      confirmationCode,
    })

    const userConfirmationCodeOnDatabase = await userConfirmationCodesRepository.findFirst({
      phone: user.props.phone,
    })

    expect(result.isRight()).toBeTruthy()
    expect(userConfirmationCodeOnDatabase).toEqual(null)
  })

  test('Não deve ser possível recuperar senha do usuário enviando um código expirado', async () => {
    jest.useFakeTimers().setSystemTime(new Date(2020, 1, 1))

    const user = createFakeUser({ phone: '5535999999999' })
    await usersRepository.save(user)

    const userConfirmationCode = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '123456',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })
    await userConfirmationCodesRepository.create(userConfirmationCode)

    jest.useFakeTimers().setSystemTime(new Date(2020, 1, 3))

    const result = await userForgotConfirmUseCase.execute({
      cpf: user.props.cpf,
      confirmationCode: userConfirmationCode.props.confirmationCode,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ExpiredConfirmationCodeError)
  })

  test('Não deve ser possível recuperar a senha de um usuário inexistente', async () => {
    const user = createFakeUser({ phone: '5537996690461' })

    const userConfirmationCode = createFakeUserConfirmationCode({
      phone: '5535999999999',
      confirmationCode: '123456',
      objectiveType: ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD,
    })

    await userConfirmationCodesRepository.create(userConfirmationCode)

    const confirmationCode = ConfirmationCode.create('123456').value as ConfirmationCode

    const result = await userForgotConfirmUseCase.execute({
      cpf: user.props.cpf,
      confirmationCode,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(NotFoundError)
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.USER))
  })
})
