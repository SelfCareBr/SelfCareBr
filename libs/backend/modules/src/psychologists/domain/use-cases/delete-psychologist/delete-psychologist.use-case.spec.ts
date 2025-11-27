import { ListOfEntities, NotFoundError } from '@backend/shared/errors'
import { ActivatedStatusFilter, ActivatedStatusFilterTypes } from '@backend/shared/value-objects'

import { InMemoryPsychologistsRepository } from '../../../infra/database/in-memory'
import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'
import { createFakePsychologist } from '../../entities'
import { DeletePsychologistUseCase } from './delete-psychologist.use-case'

describe('UseCase - DeletePsychologist', () => {
  let psychologistsRepository: PsychologistsRepositoryInterface
  let deletePsychologistUseCase: DeletePsychologistUseCase

  beforeEach(async () => {
    psychologistsRepository = new InMemoryPsychologistsRepository()

    deletePsychologistUseCase = new DeletePsychologistUseCase(psychologistsRepository)
  })

  test('Deve deletar  psicólogo', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const result = await deletePsychologistUseCase.execute({
      psychologistId: psychologist.id,
    })

    const psychologistOnDatabase = await psychologistsRepository.findFirst({
      filter: { id: psychologist.id },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
        .value as ActivatedStatusFilter,
    })

    expect(result.isRight()).toBe(true)
    expect(psychologistOnDatabase?.deletedAt).toBeDefined()
  })

  test('Deve retornar NotFoundError sem psicólogo não existir', async () => {
    const psychologist = createFakePsychologist()

    const result = await deletePsychologistUseCase.execute({
      psychologistId: psychologist.id,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.PSYCHOLOGIST))
  })
})
