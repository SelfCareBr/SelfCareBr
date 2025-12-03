import { ListOfEntities, NotFoundError } from '@backend/shared/errors'
import { HashProviderInterface, FakeHashProvider } from '@backend/shared/providers'
import {
  Uuid,
  Password,
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
} from '@backend/shared/value-objects'

import { InMemoryPsychologistsRepository } from '../../../infra'
import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'
import { Psychologist, createFakePsychologist } from '../../entities'
import { UpdatePsychologistProfilePasswordUseCase } from './update-psychologist-profile-password.use-case'

describe('UseCase - UpdatePsychologistProfilePassword', () => {
  let psychologistsRepository: PsychologistsRepositoryInterface
  let hashProvider: HashProviderInterface
  let updatePsychologistProfilePasswordUseCase: UpdatePsychologistProfilePasswordUseCase
  let psychologist: Psychologist
  let psychologistId: Uuid

  beforeEach(async () => {
    psychologistsRepository = new InMemoryPsychologistsRepository()
    hashProvider = new FakeHashProvider()
    updatePsychologistProfilePasswordUseCase = new UpdatePsychologistProfilePasswordUseCase(
      psychologistsRepository,
      hashProvider
    )
    psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    psychologistId = psychologist.id
  })

  test('Deve atualizar a nova senha', async () => {
    const password = Password.create('1234567b').value as Password

    const result = await updatePsychologistProfilePasswordUseCase.execute({
      psychologistId,
      password,
    })

    expect(result.isRight()).toBeTruthy()
  })

  test('Deve salvar no banco de dados a nova senha', async () => {
    const password = Password.create('1234567b').value as Password

    const result = await updatePsychologistProfilePasswordUseCase.execute({
      psychologistId,
      password,
    })
    const databasePsychologist = await psychologistsRepository.findFirst({
      filter: { id: psychologistId },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    const hashedPassword = await hashProvider.generateHash('1234567b')

    expect(result.isRight()).toBeTruthy()
    expect(databasePsychologist?.password).toEqual(hashedPassword)
  })

  test('Deve fazer o processamento de hash na senha recebida', async () => {
    const password = Password.create('1234567b').value as Password

    const spyGenerateHash = jest.spyOn(hashProvider, 'generateHash')

    const result = await updatePsychologistProfilePasswordUseCase.execute({
      psychologistId,
      password,
    })

    expect(result.isRight()).toBeTruthy()
    expect(psychologist.password).toEqual(`hashed-${password.value}`)
    expect(spyGenerateHash).toHaveBeenCalled()
  })

  test('Não deve atualizar um psicólogo que não existe', async () => {
    const notOnDatabasePsychologistId = Uuid.create('a24a6ea4-ce75-4665-a070-57453082c256')
      .value as Uuid
    const password = Password.create('1234567b').value as Password

    const result = await updatePsychologistProfilePasswordUseCase.execute({
      psychologistId: notOnDatabasePsychologistId,
      password,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(NotFoundError)
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.PSYCHOLOGIST))
  })
})
