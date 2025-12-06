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
import { InMemoryPsychologistsRepository } from '../../../infra/database/in-memory'
import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'
import { Psychologist, createFakePsychologist } from '../../entities'
import {
  SignupPsychologistUseCase,
  SignupPsychologistUseCaseOutput,
} from './signup-psychologist.use-case'

let hashProvider: HashProviderInterface
let storageProvider: StorageProviderInterface
let imageManipulationProvider: ImageManipulationProviderInterface
let signupPsychologistUseCase: SignupPsychologistUseCase
let psychologistsRepository: PsychologistsRepositoryInterface
let walletsRepository: InMemoryWalletsRepository
let psychologist: Psychologist
let password: Password

describe('UseCase - SignupPsychologist', () => {
  beforeEach(async () => {
    hashProvider = new FakeHashProvider()
    storageProvider = new FakeStorageProvider()
    imageManipulationProvider = new FakeImageManipulationProvider()
    psychologistsRepository = new InMemoryPsychologistsRepository()
    walletsRepository = new InMemoryWalletsRepository()

    signupPsychologistUseCase = new SignupPsychologistUseCase(
      psychologistsRepository,
      walletsRepository,
      hashProvider,
      storageProvider,
      imageManipulationProvider
    )

    psychologist = createFakePsychologist({
      avatar: 'valid-file.jpeg',
      email: 'valid@mail.com',
      crp: '97576558059',
      phone: '5537988888888',
    })

    password = Password.create('validpassword1').value as Password
  })

  test('Deve cadastrar um funcionário ao enviar dados válidos', async () => {
    const result = await signupPsychologistUseCase.execute({
      phone: psychologist.props.phone,
      name: psychologist.props.name,
      crp: psychologist.props.crp,
      avatarFile: psychologist.props.avatar,
      email: psychologist.props.email,
      avatarRotation: null,
      bio: psychologist.props.bio,
      pricePerSession: psychologist.props.pricePerSession,
      specialties: psychologist.props.specialties,
      password,
    })

    expect(result.isRight()).toBeTruthy()
    expect((result.value as SignupPsychologistUseCaseOutput.Success).psychologistId).toBeDefined()
  })

  test('Deve salvar no banco de dados o novo funcionário ao ser enviados dados válidos', async () => {
    await signupPsychologistUseCase.execute({
      phone: psychologist.props.phone,
      name: psychologist.props.name,
      crp: psychologist.props.crp,
      avatarFile: psychologist.props.avatar,
      email: psychologist.props.email,
      avatarRotation: null,
      bio: psychologist.props.bio,
      pricePerSession: psychologist.props.pricePerSession,
      specialties: psychologist.props.specialties,
      password,
    })

    const result = await psychologistsRepository.findFirst({
      filter: {
        crp: psychologist.props.crp,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(result?.id).toBeDefined()
    expect(result?.name).toEqual(psychologist.name)
    expect(result?.crp).toEqual(psychologist.crp)
    expect(result?.avatar).toEqual(psychologist.avatar)
    expect(result?.email).toEqual(psychologist.email)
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

    const result = await signupPsychologistUseCase.execute({
      phone: psychologist.props.phone,
      name: psychologist.props.name,
      crp: psychologist.props.crp,
      email: psychologist.props.email,
      avatarFile: avatarFile,
      avatarRotation: null,
      bio: psychologist.props.bio,
      pricePerSession: psychologist.props.pricePerSession,
      specialties: psychologist.props.specialties,
      password,
    })

    const newPsychologist = await psychologistsRepository.findFirst({
      filter: {
        crp: psychologist.props.crp,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(result.isRight()).toBeTruthy()
    expect(newPsychologist?.avatar).toBe('valid-file.jpeg')
  })

  test('Deve rotacionar o avatar do psicólogo', async () => {
    const spyRotate = jest.spyOn(imageManipulationProvider, 'rotate')

    const avatarRotation = ImageRotation.create(250).value as ImageRotation

    const result = await signupPsychologistUseCase.execute({
      phone: psychologist.props.phone,
      name: psychologist.props.name,
      crp: psychologist.props.crp,
      email: psychologist.props.email,
      avatarFile: psychologist.props.avatar,
      avatarRotation,
      bio: psychologist.props.bio,
      pricePerSession: psychologist.props.pricePerSession,
      specialties: psychologist.props.specialties,
      password,
    })

    expect(result.isRight()).toBeTruthy()
    expect(spyRotate).toHaveBeenCalled()
  })

  test('Não deve cadastrar um funcionário com crp já cadastrado', async () => {
    await psychologistsRepository.save(psychologist)
    const otherPsychologist = createFakePsychologist()

    const result = await signupPsychologistUseCase.execute({
      phone: otherPsychologist.props.phone,
      name: otherPsychologist.props.name,
      crp: psychologist.props.crp,
      email: otherPsychologist.props.email,
      avatarFile: psychologist.props.avatar,
      avatarRotation: null,
      bio: psychologist.props.bio,
      pricePerSession: psychologist.props.pricePerSession,
      specialties: psychologist.props.specialties,
      password,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toStrictEqual(
      new AlreadyExistsError({
        entity: AlreadyExistsEntityTypes.PSYCHOLOGIST,
        field: AlreadyExistsFieldTypes.CRP,
      })
    )
  })

  test('Não deve cadastrar um funcionário com telefone já cadastrado', async () => {
    await psychologistsRepository.save(psychologist)
    const otherPsychologist = createFakePsychologist()

    const result = await signupPsychologistUseCase.execute({
      phone: psychologist.props.phone,
      name: otherPsychologist.props.name,
      crp: otherPsychologist.props.crp,
      email: otherPsychologist.props.email,
      avatarFile: psychologist.props.avatar,
      avatarRotation: null,
      bio: psychologist.props.bio,
      pricePerSession: psychologist.props.pricePerSession,
      specialties: psychologist.props.specialties,
      password,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toStrictEqual(
      new AlreadyExistsError({
        entity: AlreadyExistsEntityTypes.PSYCHOLOGIST,
        field: AlreadyExistsFieldTypes.PHONE,
      })
    )
  })

  test('Não deve cadastrar um funcionário com email já cadastrado', async () => {
    await psychologistsRepository.save(psychologist)
    const otherPsychologist = createFakePsychologist({
      email: 'valid@mail.com',
    })

    const result = await signupPsychologistUseCase.execute({
      phone: otherPsychologist.props.phone,
      name: otherPsychologist.props.name,
      crp: otherPsychologist.props.crp,
      email: psychologist.props.email,
      avatarFile: psychologist.props.avatar,
      avatarRotation: null,
      bio: psychologist.props.bio,
      pricePerSession: psychologist.props.pricePerSession,
      specialties: psychologist.props.specialties,
      password,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toStrictEqual(
      new AlreadyExistsError({
        entity: AlreadyExistsEntityTypes.PSYCHOLOGIST,
        field: AlreadyExistsFieldTypes.EMAIL,
      })
    )
  })
})
