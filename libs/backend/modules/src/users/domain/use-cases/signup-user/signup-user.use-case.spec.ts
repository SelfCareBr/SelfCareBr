import {
  AlreadyExistsEntityTypes,
  AlreadyExistsError,
  AlreadyExistsFieldTypes,
} from '@backend/shared/errors'
import {
  FakeHashProvider,
  FakeImageManipulationProvider,
  FakeStorageProvider,
  HashProviderInterface,
  ImageManipulationProviderInterface,
  StorageProviderInterface,
} from '@backend/shared/providers'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  ImageName,
  ImageRotation,
  Password,
} from '@backend/shared/value-objects'

import { InMemoryWalletsRepository } from '../../../../wallets/infra/database/in-memory'
import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { UsersRepositoryInterface } from '../../contracts/database/repositories'
import { User, createFakeUser } from '../../entities'
import { SignupUserUseCase, SignupUserUseCaseOutput } from './signup-user.use-case'

let hashProvider: HashProviderInterface
let storageProvider: StorageProviderInterface
let imageManipulationProvider: ImageManipulationProviderInterface
let signupUserUseCase: SignupUserUseCase
let usersRepository: UsersRepositoryInterface
let walletsRepository: InMemoryWalletsRepository
let user: User
let password: Password

describe('UseCase - SignupUser', () => {
  beforeEach(async () => {
    hashProvider = new FakeHashProvider()
    storageProvider = new FakeStorageProvider()
    imageManipulationProvider = new FakeImageManipulationProvider()
    usersRepository = new InMemoryUsersRepository()
    walletsRepository = new InMemoryWalletsRepository()

    signupUserUseCase = new SignupUserUseCase(
      usersRepository,
      walletsRepository,
      hashProvider,
      storageProvider,
      imageManipulationProvider
    )

    user = createFakeUser({
      avatar: 'valid-file.jpeg',
      email: 'valid@mail.com',
      cpf: '97576558059',
      phone: '5537988888888',
    })

    password = Password.create('validpassword1').value as Password
  })

  test('Deve cadastrar um funcionário ao enviar dados válidos', async () => {
    const result = await signupUserUseCase.execute({
      phone: user.props.phone,
      name: user.props.name,
      cpf: user.props.cpf,
      avatarFile: user.props.avatar,
      email: user.props.email,
      avatarRotation: null,
      password,
    })

    expect(result.isRight()).toBeTruthy()
    expect((result.value as SignupUserUseCaseOutput.Success).userId).toBeDefined()
  })

  test('Deve salvar no banco de dados o novo funcionário ao ser enviados dados válidos', async () => {
    await signupUserUseCase.execute({
      phone: user.props.phone,
      name: user.props.name,
      cpf: user.props.cpf,
      avatarFile: user.props.avatar,
      email: user.props.email,
      avatarRotation: null,
      password,
    })

    const result = await usersRepository.findFirst({
      filter: {
        cpf: user.props.cpf,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(result?.id).toBeDefined()
    expect(result?.name).toEqual(user.name)
    expect(result?.cpf).toEqual(user.cpf)
    expect(result?.avatar).toEqual(user.avatar)
    expect(result?.email).toEqual(user.email)
    expect(result?.password).toEqual(`hashed-${password.value}`)
    expect(result?.createdAt.value).toBeInstanceOf(Date)
    expect(result?.updatedAt.value).toBeInstanceOf(Date)
    expect(result?.walletId).toBeDefined()
    const walletId = result?.props.walletId
    const wallet = walletId ? await walletsRepository.findById(walletId) : null
    expect(wallet?.balance).toBe(0)
  })

  test('Deve converter o avatar em formato jpeg', async () => {
    const avatarFile = ImageName.create('valid-file.png').value as ImageName

    const result = await signupUserUseCase.execute({
      phone: user.props.phone,
      name: user.props.name,
      cpf: user.props.cpf,
      email: user.props.email,
      avatarFile: avatarFile,
      avatarRotation: null,
      password,
    })

    const newUser = await usersRepository.findFirst({
      filter: {
        cpf: user.props.cpf,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(result.isRight()).toBeTruthy()
    expect(newUser?.avatar).toBe('valid-file.jpeg')
  })

  test('Deve rotacionar o avatar do usuário', async () => {
    const spyRotate = jest.spyOn(imageManipulationProvider, 'rotate')

    const avatarRotation = ImageRotation.create(250).value as ImageRotation

    const result = await signupUserUseCase.execute({
      phone: user.props.phone,
      name: user.props.name,
      cpf: user.props.cpf,
      email: user.props.email,
      avatarFile: user.props.avatar,
      avatarRotation,
      password,
    })

    expect(result.isRight()).toBeTruthy()
    expect(spyRotate).toHaveBeenCalled()
  })

  test('Não deve cadastrar um funcionário com cpf já cadastrado', async () => {
    await usersRepository.save(user)
    const otherUser = createFakeUser()

    const result = await signupUserUseCase.execute({
      phone: otherUser.props.phone,
      name: otherUser.props.name,
      cpf: user.props.cpf,
      email: otherUser.props.email,
      avatarFile: user.props.avatar,
      avatarRotation: null,
      password,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toStrictEqual(
      new AlreadyExistsError({
        entity: AlreadyExistsEntityTypes.USER,
        field: AlreadyExistsFieldTypes.CPF,
      })
    )
  })

  test('Não deve cadastrar um funcionário com telefone já cadastrado', async () => {
    await usersRepository.save(user)
    const otherUser = createFakeUser()

    const result = await signupUserUseCase.execute({
      phone: user.props.phone,
      name: otherUser.props.name,
      cpf: otherUser.props.cpf,
      email: otherUser.props.email,
      avatarFile: user.props.avatar,
      avatarRotation: null,
      password,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toStrictEqual(
      new AlreadyExistsError({
        entity: AlreadyExistsEntityTypes.USER,
        field: AlreadyExistsFieldTypes.PHONE,
      })
    )
  })

  test('Não deve cadastrar um funcionário com email já cadastrado', async () => {
    await usersRepository.save(user)
    const otherUser = createFakeUser({
      email: 'valid@mail.com',
    })

    const result = await signupUserUseCase.execute({
      phone: otherUser.props.phone,
      name: otherUser.props.name,
      cpf: otherUser.props.cpf,
      email: user.props.email,
      avatarFile: user.props.avatar,
      avatarRotation: null,
      password,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toStrictEqual(
      new AlreadyExistsError({
        entity: AlreadyExistsEntityTypes.USER,
        field: AlreadyExistsFieldTypes.EMAIL,
      })
    )
  })
})
