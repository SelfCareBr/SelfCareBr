import { FakeStorageProvider, StorageProviderInterface } from '@backend/shared/providers'
import { ImageName } from '@backend/shared/value-objects'

import { InMemoryPsychologistsRepository } from '../../../infra/database/in-memory'
import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'
import { createFakePsychologist } from '../../entities'
import { ShowPsychologistUseCase } from './show-psychologist.use-case'

let storageProvider: StorageProviderInterface
let psychologistsRepository: PsychologistsRepositoryInterface
let showPsychologistUseCase: ShowPsychologistUseCase

describe('UseCase - ShowPsychologistUseCase', () => {
  beforeEach(() => {
    storageProvider = new FakeStorageProvider()
    psychologistsRepository = new InMemoryPsychologistsRepository()

    showPsychologistUseCase = new ShowPsychologistUseCase(psychologistsRepository, storageProvider)
  })

  test('Deve mostrar os detalhes de um psicólogo ordenando suas subentidades', async () => {
    const psychologist = createFakePsychologist({
      avatar: 'avatar.png',
    })

    await psychologistsRepository.save(psychologist)

    const result = await showPsychologistUseCase.execute({
      id: psychologist.id,
    })

    const avatarFile = ImageName.create(psychologist.avatar as string).value as ImageName
    const avatarFolder = psychologist.avatarFolder
    const avatarSignedUrl = await storageProvider.read(avatarFile, avatarFolder)

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toEqual({
      id: psychologist.id.value,
      name: psychologist.name,
      email: psychologist.email,
      phone: psychologist.phone,
      crp: psychologist.crp,
      avatar: avatarSignedUrl,
      bio: psychologist.bio,
      specialties: psychologist.specialties,
      pricePerSession: psychologist.pricePerSession,
      availabilities: psychologist.availabilities,
      createdAt: psychologist.createdAt.value.toISOString(),
    })
  })

  test('Deve mostrar apenas os detalhes de um psicólogo ativado', async () => {
    const psychologist = createFakePsychologist({
      avatar: 'avatar.png',
    })

    await psychologistsRepository.save(psychologist)

    const result = await showPsychologistUseCase.execute({
      id: psychologist.id,
    })

    const avatarFile = ImageName.create(psychologist.avatar as string).value as ImageName
    const avatarFolder = psychologist.avatarFolder
    const avatarSignedUrl = await storageProvider.read(avatarFile, avatarFolder)

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toEqual({
      id: psychologist.id.value,
      name: psychologist.name,
      email: psychologist.email,
      phone: psychologist.phone,
      crp: psychologist.crp,
      avatar: avatarSignedUrl,
      bio: psychologist.bio,
      specialties: psychologist.specialties,
      pricePerSession: psychologist.pricePerSession,
      availabilities: psychologist.availabilities,
      createdAt: psychologist.createdAt.value.toISOString(),
    })
  })
})
