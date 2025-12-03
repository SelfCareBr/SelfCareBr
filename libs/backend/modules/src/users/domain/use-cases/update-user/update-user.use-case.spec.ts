import {
  AlreadyExistsEntityTypes,
  AlreadyExistsError,
  AlreadyExistsFieldTypes,
} from '@backend/shared/errors'
import {
  FakeImageManipulationProvider,
  FakeStorageProvider,
  ImageManipulationProviderInterface,
  StorageProviderInterface,
} from '@backend/shared/providers'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Cpf,
  Email,
  ImageName,
  PersonName,
  Phone,
} from '@backend/shared/value-objects'

import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { UsersRepositoryInterface } from '../../contracts/database/repositories'
import { createFakeUser } from '../../entities'
import { UpdateUserUseCase, UpdateUserUseCaseInput } from './update-user.use-case'

describe('UseCase - UpdateUser', () => {
  const makeUseCaseInput = (override?: Partial<UpdateUserUseCaseInput>) => {
    const name = PersonName.create('John Doe').value as PersonName
    const cpf = Cpf.create('58137250085').value as Cpf
    const email = Email.create('valid@mail.com').value as Email
    const phone = Phone.create('5537988888888').value as Phone
    const avatarFile = ImageName.create('valid-file.jpeg').value as ImageName

    return {
      name,
      cpf,
      email,
      phone,
      avatarFile,
      ...override,
    }
  }

  let storageProvider: StorageProviderInterface
  let imageManipulationProvider: ImageManipulationProviderInterface
  let updateUserUseCase: UpdateUserUseCase
  let usersRepository: UsersRepositoryInterface

  beforeEach(async () => {
    storageProvider = new FakeStorageProvider()
    imageManipulationProvider = new FakeImageManipulationProvider()
    usersRepository = new InMemoryUsersRepository()

    updateUserUseCase = new UpdateUserUseCase(
      usersRepository,
      storageProvider,
      imageManipulationProvider
    )
  })

  test('Deve atualizar dados do usuário', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)
    const input = makeUseCaseInput()

    const result = await updateUserUseCase.execute({
      userId: user.id,
      ...input,
    })

    const userOnDatabase = await usersRepository.findFirst({
      filter: { id: user.id },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(result.isRight()).toBe(true)
    expect(userOnDatabase?.name).toEqual(input.name.value)
    expect(userOnDatabase?.cpf).toEqual(input.cpf.value)
    expect(userOnDatabase?.phone).toEqual(input.phone.value)
    expect(userOnDatabase?.email).toEqual(input.email?.value)
    expect(userOnDatabase?.avatar).toEqual(input.avatarFile?.value)
  })

  test('Deve converter o avatar em formato jpeg', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)
    const input = makeUseCaseInput({
      avatarFile: ImageName.create('valid-file.png').value as ImageName,
    })

    const result = await updateUserUseCase.execute({
      userId: user.id,
      ...input,
    })

    const userOnDatabase = await usersRepository.findFirst({
      filter: { id: user.id },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(result.isRight()).toBe(true)
    expect(userOnDatabase?.avatar).toBe('valid-file.jpeg')
  })

  test('Deve sobrescrever imagem no storage provider', async () => {
    const saveSpy = jest.spyOn(storageProvider, 'save')
    const deleteSpy = jest.spyOn(storageProvider, 'delete')
    const user = createFakeUser({ avatar: 'user.jpeg' })
    await usersRepository.save(user)
    const input = makeUseCaseInput()

    const result = await updateUserUseCase.execute({
      userId: user.id,
      ...input,
    })

    expect(result.isRight()).toBe(true)
    expect(saveSpy).toHaveBeenCalled()
    expect(deleteSpy).toHaveBeenCalled()
  })

  test('Deve retornar AlreadyExistsError ao tentar atualizar cpf existente', async () => {
    const users = [createFakeUser({ cpf: '02669929001' }), createFakeUser({ cpf: '07255302009' })]
    for (const user of users) {
      await usersRepository.save(user)
    }
    const input = makeUseCaseInput()

    const result = await updateUserUseCase.execute({
      ...input,
      userId: users[0].id,
      cpf: Cpf.create(users[1].cpf).value as Cpf,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toStrictEqual(
      new AlreadyExistsError({
        entity: AlreadyExistsEntityTypes.USER,
        field: AlreadyExistsFieldTypes.CPF,
      })
    )
  })

  test('Deve retornar AlreadyExistsError ao tentar atualizar telefone existente', async () => {
    const users = [
      createFakeUser({ phone: '5535931176312' }),
      createFakeUser({ phone: '5569920577355' }),
    ]
    for (const user of users) {
      await usersRepository.save(user)
    }
    const input = makeUseCaseInput()

    const result = await updateUserUseCase.execute({
      ...input,
      userId: users[0].id,
      phone: Phone.create(users[1].phone).value as Phone,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toStrictEqual(
      new AlreadyExistsError({
        entity: AlreadyExistsEntityTypes.USER,
        field: AlreadyExistsFieldTypes.PHONE,
      })
    )
  })

  test('Deve retornar AlreadyExistsError ao tentar atualizar email existente', async () => {
    const existingEmail = 'existing@mail.com'
    const users = [
      createFakeUser({ email: 'example@mail.com' }),
      createFakeUser({ email: existingEmail }),
    ]
    for (const user of users) {
      await usersRepository.save(user)
    }
    const input = makeUseCaseInput()

    const result = await updateUserUseCase.execute({
      ...input,
      userId: users[0].id,
      email: Email.create(existingEmail).value as Email,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toStrictEqual(
      new AlreadyExistsError({
        entity: AlreadyExistsEntityTypes.USER,
        field: AlreadyExistsFieldTypes.EMAIL,
      })
    )
  })
})
