import { FakeStorageProvider, StorageProviderInterface } from '@backend/shared/providers'
import { ImageName } from '@backend/shared/value-objects'

import { ConsultationsRepositoryInterface } from '../../../../consultations/domain/contracts/database/repositories'
import { createFakeConsultation } from '../../../../consultations/domain/entities'
import { InMemoryConsultationsRepository } from '../../../../consultations/infra/database/in-memory'
import { UsersRepositoryInterface } from '../../../../users/domain/contracts/database/repositories'
import { createFakeUser } from '../../../../users/domain/entities'
import { InMemoryUsersRepository } from '../../../../users/infra/database/in-memory'
import {
  InMemoryPsychologistReviewsRepository,
  InMemoryPsychologistsRepository,
} from '../../../infra/database/in-memory'
import {
  PsychologistReviewsRepositoryInterface,
  PsychologistsRepositoryInterface,
} from '../../contracts/database/repositories'
import { createFakePsychologist } from '../../entities'
import { ShowPsychologistUseCase } from './show-psychologist.use-case'

let storageProvider: StorageProviderInterface
let psychologistsRepository: PsychologistsRepositoryInterface
let consultationsRepository: ConsultationsRepositoryInterface
let usersRepository: UsersRepositoryInterface
let reviewsRepository: PsychologistReviewsRepositoryInterface
let showPsychologistUseCase: ShowPsychologistUseCase

describe('UseCase - ShowPsychologistUseCase', () => {
  beforeEach(() => {
    storageProvider = new FakeStorageProvider()
    psychologistsRepository = new InMemoryPsychologistsRepository()
    consultationsRepository = new InMemoryConsultationsRepository()
    usersRepository = new InMemoryUsersRepository()
    reviewsRepository = new InMemoryPsychologistReviewsRepository()

    showPsychologistUseCase = new ShowPsychologistUseCase(
      psychologistsRepository,
      consultationsRepository,
      usersRepository,
      reviewsRepository,
      storageProvider
    )
  })

  test('Deve mostrar os detalhes de um psicólogo ordenando suas subentidades', async () => {
    const psychologist = createFakePsychologist({
      avatar: 'avatar.png',
    })
    const user = createFakeUser({ avatar: 'user-avatar.png' })
    const consultation = createFakeConsultation({
      psychologistId: psychologist.id.value,
      userId: user.id.value,
    })

    await psychologistsRepository.save(psychologist)
    await usersRepository.save(user)
    await consultationsRepository.save(consultation)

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
      ratingAverage: 0,
      ratingCount: 0,
      reviews: [],
      consultations: [
        {
          id: consultation.id.value,
          user: {
            id: user.id.value,
            name: user.name,
            avatar: await storageProvider.read(user.props.avatar as any, user.avatarFolder),
          },
          scheduledAt: consultation.scheduledAt.toISOString(),
          status: consultation.status,
        },
      ],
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
      ratingAverage: 0,
      ratingCount: 0,
      reviews: [],
      consultations: [],
      createdAt: psychologist.createdAt.value.toISOString(),
    })
  })
})
