import { FakeStorageProvider } from '@backend/shared/providers'
import { faker } from '@faker-js/faker'

import {
  createFakePsychologist,
  PsychologistsRepositoryInterface,
  PsychologistReviewsRepositoryInterface,
} from '../../..'
import {
  InMemoryPsychologistReviewsRepository,
  InMemoryPsychologistsRepository,
} from '../../../infra/database/in-memory'
import { ListPsychologistsUseCase } from './list-psychologists.use-case'

describe('UseCase - ListPsychologistsUseCase', () => {
  let listPsychologistsUseCase: ListPsychologistsUseCase

  let psychologistsRepository: PsychologistsRepositoryInterface
  let reviewsRepository: PsychologistReviewsRepositoryInterface

  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()
    reviewsRepository = new InMemoryPsychologistReviewsRepository()

    const storageProvider = new FakeStorageProvider()
    listPsychologistsUseCase = new ListPsychologistsUseCase(
      psychologistsRepository,
      reviewsRepository,
      storageProvider
    )
  })

  test('Deve listar psicólogos', async () => {
    const psychologists = [
      createFakePsychologist({
        name: faker.person.fullName(),
        crp: '984.397.870-65',
        phone: '5583935125555',
      }),
      createFakePsychologist({
        name: faker.person.fullName(),
        crp: '057.713.960-60',
        phone: '5591936119548',
      }),
      createFakePsychologist({
        name: faker.person.fullName(),
        crp: '567.078.190-20',
        phone: '5562921372278',
      }),
    ]
    for (const psychologist of psychologists) {
      await psychologistsRepository.save(psychologist)
    }

    const result = await listPsychologistsUseCase.execute()

    expect(result).toEqual(
      psychologists.map((psychologist) => {
        return {
          id: psychologist.id.value,
          name: psychologist.name,
          avatar: psychologist.avatar,
          createdAt: psychologist.createdAt.value.toISOString(),
          crp: psychologist.crp,
          bio: psychologist.bio,
          specialties: psychologist.specialties,
          pricePerSession: psychologist.pricePerSession,
          ratingAverage: 0,
          ratingCount: 0,
        }
      })
    )
  })
})
