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
  Crp,
  Currency,
  Description,
  Email,
  ImageName,
  PersonName,
  Phone,
  Specialty,
} from '@backend/shared/value-objects'

import { InMemoryPsychologistsRepository } from '../../../infra/database/in-memory'
import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'
import { createFakePsychologist } from '../../entities'
import {
  UpdatePsychologistUseCase,
  UpdatePsychologistUseCaseInput,
} from './update-psychologist.use-case'

describe('UseCase - UpdatePsychologist', () => {
  const makeUseCaseInput = (override?: Partial<UpdatePsychologistUseCaseInput>) => {
    const name = PersonName.create('John Doe').value as PersonName
    const crp = Crp.create('58137250085').value as Crp
    const email = Email.create('valid@mail.com').value as Email
    const phone = Phone.create('5537988888888').value as Phone
    const avatarFile = ImageName.create('valid-file.jpeg').value as ImageName
    const specialties = ['Terapia Cognitivo-Comportamental', 'Ansiedade'].map(
      (s) => Specialty.create(s).value as Specialty
    )
    const pricePerSession = Currency.create(1500).value as Currency
    const bio = Description.create('Psicóloga com experiência em TCC').value as Description

    return {
      name,
      crp,
      email,
      phone,
      avatarFile,
      specialties,
      pricePerSession,
      bio,
      ...override,
    }
  }

  let storageProvider: StorageProviderInterface
  let imageManipulationProvider: ImageManipulationProviderInterface
  let updatePsychologistUseCase: UpdatePsychologistUseCase
  let psychologistsRepository: PsychologistsRepositoryInterface

  beforeEach(async () => {
    storageProvider = new FakeStorageProvider()
    imageManipulationProvider = new FakeImageManipulationProvider()
    psychologistsRepository = new InMemoryPsychologistsRepository()

    updatePsychologistUseCase = new UpdatePsychologistUseCase(
      psychologistsRepository,
      storageProvider,
      imageManipulationProvider
    )
  })

  test('Deve atualizar dados do psicólogo', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)
    const input = makeUseCaseInput()

    const result = await updatePsychologistUseCase.execute({
      psychologistId: psychologist.id,
      ...input,
    })

    const psychologistOnDatabase = await psychologistsRepository.findFirst({
      filter: { id: psychologist.id },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(result.isRight()).toBe(true)
    expect(psychologistOnDatabase?.name).toEqual(input.name.value)
    expect(psychologistOnDatabase?.crp).toEqual(input.crp.value)
    expect(psychologistOnDatabase?.phone).toEqual(input.phone.value)
    expect(psychologistOnDatabase?.email).toEqual(input.email?.value)
    expect(psychologistOnDatabase?.avatar).toEqual(input.avatarFile?.value)
  })

  test('Deve converter o avatar em formato jpeg', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)
    const input = makeUseCaseInput({
      avatarFile: ImageName.create('valid-file.png').value as ImageName,
    })

    const result = await updatePsychologistUseCase.execute({
      psychologistId: psychologist.id,
      ...input,
    })

    const psychologistOnDatabase = await psychologistsRepository.findFirst({
      filter: { id: psychologist.id },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(result.isRight()).toBe(true)
    expect(psychologistOnDatabase?.avatar).toBe('valid-file.jpeg')
  })

  test('Deve sobrescrever imagem no storage provider', async () => {
    const saveSpy = jest.spyOn(storageProvider, 'save')
    const deleteSpy = jest.spyOn(storageProvider, 'delete')
    const psychologist = createFakePsychologist({ avatar: 'psychologist.jpeg' })
    await psychologistsRepository.save(psychologist)
    const input = makeUseCaseInput()

    const result = await updatePsychologistUseCase.execute({
      psychologistId: psychologist.id,
      ...input,
    })

    expect(result.isRight()).toBe(true)
    expect(saveSpy).toHaveBeenCalled()
    expect(deleteSpy).toHaveBeenCalled()
  })

  test('Deve retornar AlreadyExistsError ao tentar atualizar crp existente', async () => {
    const psychologists = [
      createFakePsychologist({ crp: '06/123456' }),
      createFakePsychologist({ crp: '06/000111' }),
    ]
    for (const psychologist of psychologists) {
      await psychologistsRepository.save(psychologist)
    }
    const input = makeUseCaseInput()

    const result = await updatePsychologistUseCase.execute({
      ...input,
      psychologistId: psychologists[0].id,
      crp: Crp.create(psychologists[1].crp).value as Crp,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toStrictEqual(
      new AlreadyExistsError({
        entity: AlreadyExistsEntityTypes.PSYCHOLOGIST,
        field: AlreadyExistsFieldTypes.CRP,
      })
    )
  })

  test('Deve retornar AlreadyExistsError ao tentar atualizar telefone existente', async () => {
    const psychologists = [
      createFakePsychologist({ phone: '5535931176312' }),
      createFakePsychologist({ phone: '5569920577355' }),
    ]
    for (const psychologist of psychologists) {
      await psychologistsRepository.save(psychologist)
    }
    const input = makeUseCaseInput()

    const result = await updatePsychologistUseCase.execute({
      ...input,
      psychologistId: psychologists[0].id,
      phone: Phone.create(psychologists[1].phone).value as Phone,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toStrictEqual(
      new AlreadyExistsError({
        entity: AlreadyExistsEntityTypes.PSYCHOLOGIST,
        field: AlreadyExistsFieldTypes.PHONE,
      })
    )
  })

  test('Deve retornar AlreadyExistsError ao tentar atualizar email existente', async () => {
    const existingEmail = 'existing@mail.com'
    const psychologists = [
      createFakePsychologist({ email: 'example@mail.com' }),
      createFakePsychologist({ email: existingEmail }),
    ]
    for (const psychologist of psychologists) {
      await psychologistsRepository.save(psychologist)
    }
    const input = makeUseCaseInput()

    const result = await updatePsychologistUseCase.execute({
      ...input,
      psychologistId: psychologists[0].id,
      email: Email.create(existingEmail).value as Email,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toStrictEqual(
      new AlreadyExistsError({
        entity: AlreadyExistsEntityTypes.PSYCHOLOGIST,
        field: AlreadyExistsFieldTypes.EMAIL,
      })
    )
  })
})
