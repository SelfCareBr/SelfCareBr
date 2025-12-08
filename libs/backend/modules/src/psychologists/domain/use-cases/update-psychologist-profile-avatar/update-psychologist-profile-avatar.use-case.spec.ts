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

import {
  UpdatePsychologistProfileAvatarUseCase,
  UpdatePsychologistProfileAvatarUseCaseOutput,
} from '.'
import { InMemoryPsychologistsRepository } from '../../../infra'
import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'
import { createFakePsychologist } from '../../entities'

describe('UseCase - UpdatePsychologistProfileAvatar', () => {
  let storageProvider: StorageProviderInterface
  let imageManipulationProvider: ImageManipulationProviderInterface
  let psychologistsRepository: PsychologistsRepositoryInterface
  let updatePsychologistProfileAvatarUseCase: UpdatePsychologistProfileAvatarUseCase

  beforeEach(() => {
    storageProvider = new FakeStorageProvider()
    imageManipulationProvider = new FakeImageManipulationProvider()
    psychologistsRepository = new InMemoryPsychologistsRepository()
    updatePsychologistProfileAvatarUseCase = new UpdatePsychologistProfileAvatarUseCase(
      psychologistsRepository,
      storageProvider,
      imageManipulationProvider
    )
  })

  test('Deve alterar o avatar de um psicólogo', async () => {
    const validAvatarFilename = 'valid-file.jpeg'

    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const avatar = ImageName.create(validAvatarFilename).value as ImageName

    const result = await updatePsychologistProfileAvatarUseCase.execute({
      psychologistId: psychologist.id,
      avatar,
    })

    const avatarFolder = FilePath.create(appConfig.storage.folders.psychologists.avatar)
      .value as FilePath
    const avatarSignedUrl = await storageProvider.read(avatar, avatarFolder)

    expect(result.isRight()).toBeTruthy()
    expect((result.value as UpdatePsychologistProfileAvatarUseCaseOutput.Success).avatar).toBe(
      avatarSignedUrl
    )
  })

  test('Deve atualizar o avatar do psicólogo no banco de dados', async () => {
    const validAvatarFilename = 'valid-file.jpeg'

    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const avatar = ImageName.create(validAvatarFilename).value as ImageName

    const result = await updatePsychologistProfileAvatarUseCase.execute({
      psychologistId: psychologist.id,
      avatar,
    })

    expect(result.isRight()).toBeTruthy()

    const updatedPsychologist = await psychologistsRepository.findFirst({
      filter: { id: psychologist.id },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    expect(updatedPsychologist?.avatar).toBe(validAvatarFilename)
  })

  test('Deve converter o avatar em formato jpeg', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const avatar = ImageName.create('valid-file.png').value as ImageName

    const result = await updatePsychologistProfileAvatarUseCase.execute({
      psychologistId: psychologist.id,
      avatar,
    })

    const avatarFolder = FilePath.create(appConfig.storage.folders.psychologists.avatar)
      .value as FilePath
    const convertedFilename = await imageManipulationProvider.convertToJpeg(avatar)

    const avatarSignedUrl = await storageProvider.read(convertedFilename, avatarFolder)

    expect(result.isRight()).toBeTruthy()
    expect((result.value as UpdatePsychologistProfileAvatarUseCaseOutput.Success).avatar).toBe(
      avatarSignedUrl
    )

    const updatedPsychologist = await psychologistsRepository.findFirst({
      filter: { id: psychologist.id },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    expect(updatedPsychologist?.avatar).toBe('valid-file.jpeg')
  })

  test('Deve rotacionar o novo avatar do psicólogo', async () => {
    const psychologist = createFakePsychologist({ avatar: 'old-avatar.jpeg' })
    await psychologistsRepository.save(psychologist)

    const avatar = ImageName.create('valid-file.jpeg').value as ImageName

    const result = await updatePsychologistProfileAvatarUseCase.execute({
      psychologistId: psychologist.id,
      avatar,
    })

    expect(result.isRight()).toBeTruthy()
  })

  test('Deve remover o avatar antigo do psicólogo', async () => {
    const psychologist = createFakePsychologist({ avatar: 'old-avatar.jpeg' })
    await psychologistsRepository.save(psychologist)

    const avatar = ImageName.create('valid-file.jpeg').value as ImageName

    const spyDelete = jest.spyOn(storageProvider, 'delete')

    const result = await updatePsychologistProfileAvatarUseCase.execute({
      psychologistId: psychologist.id,
      avatar,
    })

    expect(result.isRight()).toBeTruthy()
    expect(spyDelete).toHaveBeenCalled()
  })

  test('Deve salvar o novo avatar do psicólogo', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const avatar = ImageName.create('valid-file.jpeg').value as ImageName

    const spySave = jest.spyOn(storageProvider, 'save')

    const result = await updatePsychologistProfileAvatarUseCase.execute({
      psychologistId: psychologist.id,
      avatar,
    })

    expect(result.isRight()).toBeTruthy()
    expect(spySave).toHaveBeenCalled()
  })

  test('Não deve alterar o avatar de um psicólogo inexistente', async () => {
    const notOnDatabasePsychologistId = Uuid.create('1f8959a4-c5dd-4959-b0b3-14310b051d87')
      .value as Uuid
    const avatar = ImageName.create('valid-file.jpeg').value as ImageName

    const result = await updatePsychologistProfileAvatarUseCase.execute({
      psychologistId: notOnDatabasePsychologistId,
      avatar,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(NotFoundError)
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.PSYCHOLOGIST))
  })

  test('Não deve alterar o avatar ao receber um filepath inválido', async () => {
    appConfig.storage.folders.psychologists.avatar = 'inv@lid'

    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const avatar = ImageName.create('valid-file.jpeg').value as ImageName

    const result = await updatePsychologistProfileAvatarUseCase.execute({
      psychologistId: psychologist.id,
      avatar,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
