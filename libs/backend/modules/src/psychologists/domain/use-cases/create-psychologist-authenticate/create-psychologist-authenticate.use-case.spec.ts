import { QueueProviderInterface } from '@backend/shared/contracts'
import { InvalidCredentialsError } from '@backend/shared/errors'
import {
  HashProviderInterface,
  FakeHashProvider,
  FakeQueueProvider,
} from '@backend/shared/providers'
import { Password } from '@backend/shared/value-objects'

import {
  InMemoryPsychologistConfirmationCodesRepository,
  InMemoryPsychologistsRepository,
} from '../../../infra/database/in-memory'
import {
  PsychologistConfirmationCodesRepositoryInterface,
  PsychologistsRepositoryInterface,
} from '../../contracts/database/repositories'
import { createFakePsychologist, createFakePsychologistConfirmationCode } from '../../entities'
import { CreatePsychologistAuthenticateUseCase } from './create-psychologist-authenticate.use-case'

let psychologistsRepository: PsychologistsRepositoryInterface
let psychologistConfirmationCodesRepository: PsychologistConfirmationCodesRepositoryInterface
let hashProvider: HashProviderInterface
let queueProvider: QueueProviderInterface
let createPsychologistAuthenticateUseCase: CreatePsychologistAuthenticateUseCase

describe('UseCase - CreatePsychologistAuthenticate', () => {
  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()
    psychologistConfirmationCodesRepository = new InMemoryPsychologistConfirmationCodesRepository()
    hashProvider = new FakeHashProvider()
    queueProvider = new FakeQueueProvider()

    createPsychologistAuthenticateUseCase = new CreatePsychologistAuthenticateUseCase(
      psychologistsRepository,
      psychologistConfirmationCodesRepository,
      hashProvider,
      queueProvider
    )
  })

  test('Deve ser possível solicitar autenticação ao enviar dados válidos', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const password = Password.create('validpassword1').value as Password

    const result = await createPsychologistAuthenticateUseCase.execute({
      crp: psychologist.props.crp,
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
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const password = Password.create('validpassword1').value as Password

    const result = await createPsychologistAuthenticateUseCase.execute({
      crp: psychologist.props.crp,
      password,
    })
    expect(result.isRight()).toBeTruthy()
  })

  test('Deve salvar o código de confirmação no banco de dados em caso de sucesso', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const password = Password.create('validpassword1').value as Password

    const result = await createPsychologistAuthenticateUseCase.execute({
      crp: psychologist.props.crp,
      password,
    })
    expect(result.isRight()).toBeTruthy()

    const confirmationCode = await psychologistConfirmationCodesRepository.findFirst({
      phone: psychologist.props.phone,
    })

    expect(confirmationCode).not.toBeNull()
  })

  test('Deve adicionar o job na fila em caso de sucesso do SignUp', async () => {
    const sendQueueSpy = jest.spyOn(queueProvider, 'addJob')

    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const password = Password.create('validpassword1').value as Password

    const result = await createPsychologistAuthenticateUseCase.execute({
      crp: psychologist.props.crp,
      password,
    })

    expect(result.isRight()).toBeTruthy()
    expect(sendQueueSpy).toHaveBeenCalled()
  })

  test('Deve remover os códigos antigos antes de gerar um novo código de confirmação', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const password = Password.create('validpassword1').value as Password

    const confirmationCode1 = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '000001',
    })
    const confirmationCode2 = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '000002',
    })
    const confirmationCode3 = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '000003',
    })

    await psychologistConfirmationCodesRepository.create(confirmationCode1)
    await psychologistConfirmationCodesRepository.create(confirmationCode2)
    await psychologistConfirmationCodesRepository.create(confirmationCode3)

    const result = await createPsychologistAuthenticateUseCase.execute({
      crp: psychologist.props.crp,
      password,
    })

    const psychologistConfirmationCodeOnDatabase =
      await psychologistConfirmationCodesRepository.findFirst({
        phone: psychologist.props.phone,
      })

    expect(result.isRight()).toBeTruthy()
    expect(psychologistConfirmationCodeOnDatabase).not.toBeNull()
  })

  test('Não deve confirmar a autenticação de um psicólogo que não esteja cadastrado', async () => {
    const psychologist = createFakePsychologist()

    const password = Password.create('validpassword1').value as Password

    const result = await createPsychologistAuthenticateUseCase.execute({
      crp: psychologist.props.crp,
      password,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toEqual(new InvalidCredentialsError())
  })

  test('Não deve confirmar a autenticação de um psicólogo com uma senha diferente da sua', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const wrongPassword = Password.create('another-valid-password1').value as Password

    const result = await createPsychologistAuthenticateUseCase.execute({
      crp: psychologist.props.crp,
      password: wrongPassword,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toEqual(new InvalidCredentialsError())
  })
})
