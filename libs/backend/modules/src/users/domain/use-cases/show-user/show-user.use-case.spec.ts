import { FakeStorageProvider, StorageProviderInterface } from '@backend/shared/providers'
import { ImageName } from '@backend/shared/value-objects'

import { ConsultationsRepositoryInterface } from '../../../../consultations/domain/contracts/database/repositories'
import { createFakeConsultation } from '../../../../consultations/domain/entities/consultation.entity.fake'
import { InMemoryConsultationsRepository } from '../../../../consultations/infra/database/in-memory'
import { PsychologistsRepositoryInterface } from '../../../../psychologists/domain/contracts/database/repositories'
import { createFakePsychologist } from '../../../../psychologists/domain/entities'
import { InMemoryPsychologistsRepository } from '../../../../psychologists/infra/database/in-memory'
import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { UsersRepositoryInterface } from '../../contracts/database/repositories'
import { createFakeUser } from '../../entities'
import { ShowUserUseCase } from './show-user.use-case'

let storageProvider: StorageProviderInterface
let usersRepository: UsersRepositoryInterface
let consultationsRepository: ConsultationsRepositoryInterface
let psychologistsRepository: PsychologistsRepositoryInterface
let showUserUseCase: ShowUserUseCase

describe('UseCase - ShowUserUseCase', () => {
  beforeEach(() => {
    storageProvider = new FakeStorageProvider()
    usersRepository = new InMemoryUsersRepository()
    consultationsRepository = new InMemoryConsultationsRepository()
    psychologistsRepository = new InMemoryPsychologistsRepository()

    showUserUseCase = new ShowUserUseCase(
      usersRepository,
      consultationsRepository,
      psychologistsRepository,
      storageProvider
    )
  })

  test('Deve mostrar os detalhes de um usuário ordenando suas subentidades', async () => {
    const creator = createFakeUser()
    await usersRepository.save(creator)

    const user = createFakeUser({
      avatar: 'avatar.png',
      createdByUserId: creator.id.value,
    })

    await usersRepository.save(user)
    const psychologist = createFakePsychologist({ avatar: 'avatar-psy.png' })
    await psychologistsRepository.save(psychologist)
    const consultation = createFakeConsultation({
      userId: user.id.value,
      psychologistId: psychologist.id.value,
    })
    await consultationsRepository.save(consultation)

    const result = await showUserUseCase.execute({
      id: user.id,
    })

    const avatarFile = ImageName.create(user.avatar as string).value as ImageName
    const avatarFolder = user.avatarFolder
    const avatarSignedUrl = await storageProvider.read(avatarFile, avatarFolder)

    expect(result.isRight()).toBeTruthy()

    expect(result.value).toEqual({
      id: user.id.value,
      name: user.name,
      avatar: avatarSignedUrl,
      cpf: user.cpf,
      phone: user.phone,
      createdAt: user.createdAt.value.toISOString(),
      createdByUser: {
        id: creator.id.value,
        name: creator.name,
      },
      consultations: [
        {
          id: consultation.id.value,
          psychologist: {
            id: psychologist.id.value,
            name: psychologist.name,
            avatar: await storageProvider.read(
              psychologist.props.avatar as any,
              psychologist.avatarFolder
            ),
          },
          scheduledAt: consultation.scheduledAt.toISOString(),
          status: consultation.status,
        },
      ],
    })
  })

  test('Deve mostrar apenas os detalhes de um usuário ativado', async () => {
    const user = createFakeUser({
      avatar: 'avatar.png',
    })

    await usersRepository.save(user)

    const result = await showUserUseCase.execute({
      id: user.id,
    })

    const avatarFile = ImageName.create(user.avatar as string).value as ImageName
    const avatarFolder = user.avatarFolder
    const avatarSignedUrl = await storageProvider.read(avatarFile, avatarFolder)

    expect(result.isRight()).toBeTruthy()

    expect(result.value).toEqual({
      id: user.id.value,
      name: user.name,
      avatar: avatarSignedUrl,
      cpf: user.cpf,
      phone: user.phone,
      createdAt: user.createdAt.value.toISOString(),
      createdByUser: null,
      consultations: [],
    })
  })
})
