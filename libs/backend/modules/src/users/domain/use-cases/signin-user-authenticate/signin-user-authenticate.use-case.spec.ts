import { QueueProviderInterface } from '@backend/shared/contracts'
import { InvalidCredentialsError } from '@backend/shared/errors'
import {
  FakeHashProvider,
  FakeQueueProvider,
  HashProviderInterface,
} from '@backend/shared/providers'
import { Password } from '@backend/shared/value-objects'

import {
  InMemoryUserConfirmationCodesRepository,
  InMemoryUsersRepository,
} from '../../../infra/database/in-memory'
import {
  UserConfirmationCodesRepositoryInterface,
  UsersRepositoryInterface,
} from '../../contracts/database/repositories'
import { createFakeUser, createFakeUserConfirmationCode } from '../../entities'
import { SigninUserAuthenticateUseCase } from './signin-user-authenticate.use-case'

let usersRepository: UsersRepositoryInterface
let userConfirmationCodesRepository: UserConfirmationCodesRepositoryInterface
let hashProvider: HashProviderInterface
let queueProvider: QueueProviderInterface
let signinUserAuthenticateUseCase: SigninUserAuthenticateUseCase

describe('UseCase - SigninUserAuthenticate', () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    userConfirmationCodesRepository = new InMemoryUserConfirmationCodesRepository()
    hashProvider = new FakeHashProvider()
    queueProvider = new FakeQueueProvider()

    signinUserAuthenticateUseCase = new SigninUserAuthenticateUseCase(
      usersRepository,
      userConfirmationCodesRepository,
      hashProvider,
      queueProvider
    )
  })

  test('Deve ser possível solicitar autenticação ao enviar dados válidos', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const password = Password.create('validpassword1').value as Password

    const result = await signinUserAuthenticateUseCase.execute({
      cpf: user.props.cpf,
      password,
    })

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        phone: expect.any(String),
      })
    )
  })

  test('Deve enviar um código de confirmação de autenticação com um telefone válido', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const password = Password.create('validpassword1').value as Password

    const result = await signinUserAuthenticateUseCase.execute({
      cpf: user.props.cpf,
      password,
    })
    expect(result.isRight()).toBeTruthy()
  })

  test('Deve salvar o código de confirmação no banco de dados em caso de sucesso', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const password = Password.create('validpassword1').value as Password

    const result = await signinUserAuthenticateUseCase.execute({
      cpf: user.props.cpf,
      password,
    })
    expect(result.isRight()).toBeTruthy()

    const confirmationCode = await userConfirmationCodesRepository.findFirst({
      phone: user.props.phone,
    })

    expect(confirmationCode).not.toBeNull()
  })

  test('Deve adicionar o job na fila em caso de sucesso do SignUp', async () => {
    const sendQueueSpy = jest.spyOn(queueProvider, 'addJob')

    const user = createFakeUser()
    await usersRepository.save(user)

    const password = Password.create('validpassword1').value as Password

    const result = await signinUserAuthenticateUseCase.execute({
      cpf: user.props.cpf,
      password,
    })

    expect(result.isRight()).toBeTruthy()
    expect(sendQueueSpy).toHaveBeenCalled()
  })

  test('Deve remover os códigos antigos antes de gerar um novo código de confirmação', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const password = Password.create('validpassword1').value as Password

    const confirmationCode1 = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '000001',
    })
    const confirmationCode2 = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '000002',
    })
    const confirmationCode3 = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '000003',
    })

    await userConfirmationCodesRepository.create(confirmationCode1)
    await userConfirmationCodesRepository.create(confirmationCode2)
    await userConfirmationCodesRepository.create(confirmationCode3)

    const result = await signinUserAuthenticateUseCase.execute({
      cpf: user.props.cpf,
      password,
    })

    const userConfirmationCodeOnDatabase = await userConfirmationCodesRepository.findFirst({
      phone: user.props.phone,
    })

    expect(result.isRight()).toBeTruthy()
    expect(userConfirmationCodeOnDatabase).not.toBeNull()
  })

  test('Não deve confirmar a autenticação de um usuário que não esteja cadastrado', async () => {
    const user = createFakeUser()

    const password = Password.create('validpassword1').value as Password

    const result = await signinUserAuthenticateUseCase.execute({
      cpf: user.props.cpf,
      password,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toEqual(new InvalidCredentialsError())
  })

  test('Não deve confirmar a autenticação de um usuário com uma senha diferente da sua', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const wrongPassword = Password.create('another-valid-password1').value as Password

    const result = await signinUserAuthenticateUseCase.execute({
      cpf: user.props.cpf,
      password: wrongPassword,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toEqual(new InvalidCredentialsError())
  })
})
