import { appConfig } from '@backend/shared/config'
import { ListOfEntities, NotFoundError } from '@backend/shared/errors'
import {
  FakeImageManipulationProvider,
  FakeStorageProvider,
  ImageManipulationProviderInterface,
  StorageProviderInterface,
} from '@backend/shared/providers'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  FilePath,
  ImageName,
  Uuid,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import { UpdateUserProfileAvatarUseCase, UpdateUserProfileAvatarUseCaseOutput } from '.'
import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { UsersRepositoryInterface } from '../../contracts'
import { createFakeUser } from '../../entities'

describe('UseCase - UpdateUserProfileAvatar', () => {
  let storageProvider: StorageProviderInterface
  let imageManipulationProvider: ImageManipulationProviderInterface
  let usersRepository: UsersRepositoryInterface
  let updateUserProfileAvatarUseCase: UpdateUserProfileAvatarUseCase

  beforeEach(() => {
    storageProvider = new FakeStorageProvider()
    imageManipulationProvider = new FakeImageManipulationProvider()
    usersRepository = new InMemoryUsersRepository()
    updateUserProfileAvatarUseCase = new UpdateUserProfileAvatarUseCase(
      usersRepository,
      storageProvider,
      imageManipulationProvider
    )
  })

  test('Deve alterar o avatar de um usuário', async () => {
    const validAvatarFilename = 'valid-file.jpeg'

    const user = createFakeUser()
    await usersRepository.save(user)

    const avatar = ImageName.create(validAvatarFilename).value as ImageName

    const result = await updateUserProfileAvatarUseCase.execute({
      userId: user.id,
      avatar,
    })

    const avatarFolder = FilePath.create(appConfig.storage.folders.users.avatar).value as FilePath
    const avatarSignedUrl = await storageProvider.read(avatar, avatarFolder)

    expect(result.isRight()).toBeTruthy()
    expect((result.value as UpdateUserProfileAvatarUseCaseOutput.Success).avatar).toBe(
      avatarSignedUrl
    )
  })

  test('Deve atualizar o avatar do usuário no banco de dados', async () => {
    const validAvatarFilename = 'valid-file.jpeg'

    const user = createFakeUser()
    await usersRepository.save(user)

    const avatar = ImageName.create(validAvatarFilename).value as ImageName

    const result = await updateUserProfileAvatarUseCase.execute({
      userId: user.id,
      avatar,
    })

    expect(result.isRight()).toBeTruthy()

    const updatedUser = await usersRepository.findFirst({
      filter: { id: user.id },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    expect(updatedUser?.avatar).toBe(validAvatarFilename)
  })

  test('Deve converter o avatar em formato jpeg', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const avatar = ImageName.create('valid-file.png').value as ImageName

    const result = await updateUserProfileAvatarUseCase.execute({
      userId: user.id,
      avatar,
    })

    const avatarFolder = FilePath.create(appConfig.storage.folders.users.avatar).value as FilePath
    const convertedFilename = await imageManipulationProvider.convertToJpeg(avatar)

    const avatarSignedUrl = await storageProvider.read(convertedFilename, avatarFolder)

    expect(result.isRight()).toBeTruthy()
    expect((result.value as UpdateUserProfileAvatarUseCaseOutput.Success).avatar).toBe(
      avatarSignedUrl
    )

    const updatedUser = await usersRepository.findFirst({
      filter: { id: user.id },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    expect(updatedUser?.avatar).toBe('valid-file.jpeg')
  })

  test('Deve rotacionar o novo avatar do usuário', async () => {
    const user = createFakeUser({ avatar: 'old-avatar.jpeg' })
    await usersRepository.save(user)

    const avatar = ImageName.create('valid-file.jpeg').value as ImageName

    const result = await updateUserProfileAvatarUseCase.execute({
      userId: user.id,
      avatar,
    })

    expect(result.isRight()).toBeTruthy()
  })

  test('Deve remover o avatar antigo do usuário', async () => {
    const user = createFakeUser({ avatar: 'old-avatar.jpeg' })
    await usersRepository.save(user)

    const avatar = ImageName.create('valid-file.jpeg').value as ImageName

    const spyDelete = jest.spyOn(storageProvider, 'delete')

    const result = await updateUserProfileAvatarUseCase.execute({
      userId: user.id,
      avatar,
    })

    expect(result.isRight()).toBeTruthy()
    expect(spyDelete).toHaveBeenCalled()
  })

  test('Deve salvar o novo avatar do usuário', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const avatar = ImageName.create('valid-file.jpeg').value as ImageName

    const spySave = jest.spyOn(storageProvider, 'save')

    const result = await updateUserProfileAvatarUseCase.execute({
      userId: user.id,
      avatar,
    })

    expect(result.isRight()).toBeTruthy()
    expect(spySave).toHaveBeenCalled()
  })

  test('Não deve alterar o avatar de um usuário inexistente', async () => {
    const notOnDatabaseUserId = Uuid.create('1f8959a4-c5dd-4959-b0b3-14310b051d87').value as Uuid
    const avatar = ImageName.create('valid-file.jpeg').value as ImageName

    const result = await updateUserProfileAvatarUseCase.execute({
      userId: notOnDatabaseUserId,
      avatar,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(NotFoundError)
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.USER))
  })

  test('Não deve alterar o avatar ao receber um filepath inválido', async () => {
    appConfig.storage.folders.users.avatar = 'inv@lid'

    const user = createFakeUser()
    await usersRepository.save(user)

    const avatar = ImageName.create('valid-file.jpeg').value as ImageName

    const result = await updateUserProfileAvatarUseCase.execute({
      userId: user.id,
      avatar,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
