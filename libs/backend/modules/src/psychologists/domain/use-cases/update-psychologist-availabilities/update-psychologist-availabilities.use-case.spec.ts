import {
  DuplicatedAvailabilityDayError,
  DuplicatedAvailabilityTimeError,
  NotFoundError,
} from '@backend/shared/errors'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Time,
  Uuid,
  WeekDay,
  WeekDayTypes,
} from '@backend/shared/value-objects'

import { InMemoryPsychologistsRepository } from '../../../infra/database/in-memory'
import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'
import { createFakePsychologist } from '../../entities'
import { UpdatePsychologistAvailabilitiesUseCase } from './update-psychologist-availabilities.use-case'

describe('UseCase - UpdatePsychologistAvailabilitiesUseCase', () => {
  let psychologistsRepository: PsychologistsRepositoryInterface
  let updatePsychologistAvailabilitiesUseCase: UpdatePsychologistAvailabilitiesUseCase

  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()
    updatePsychologistAvailabilitiesUseCase = new UpdatePsychologistAvailabilitiesUseCase(
      psychologistsRepository
    )
  })

  test('Deve atualizar a disponibilidade com sucesso', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const result = await updatePsychologistAvailabilitiesUseCase.execute({
      psychologistId: psychologist.id,
      availabilities: [
        {
          weekDay: WeekDay.create(WeekDayTypes.MONDAY).value as WeekDay,
          timeSlots: [Time.create('09:00').value as Time],
        },
      ],
    })

    const saved = await psychologistsRepository.findFirst({
      filter: { id: psychologist.id },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
        .value as ActivatedStatusFilter,
    })

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toEqual({
      availabilities: [{ weekDay: WeekDayTypes.MONDAY, timeSlots: ['09:00'] }],
    })
    expect(saved?.availabilities).toEqual([{ weekDay: WeekDayTypes.MONDAY, timeSlots: ['09:00'] }])
  })

  test('Deve retornar erro se o psicólogo não existir', async () => {
    const result = await updatePsychologistAvailabilitiesUseCase.execute({
      psychologistId: Uuid.create('8d1a1e5e-60d9-4d66-a508-fb91c775f803').value as Uuid,
      availabilities: [],
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(NotFoundError)
  })

  test('Deve retornar erro se houver dia repetido', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const result = await updatePsychologistAvailabilitiesUseCase.execute({
      psychologistId: psychologist.id,
      availabilities: [
        {
          weekDay: WeekDay.create(WeekDayTypes.MONDAY).value as WeekDay,
          timeSlots: [Time.create('09:00').value as Time],
        },
        {
          weekDay: WeekDay.create(WeekDayTypes.MONDAY).value as WeekDay,
          timeSlots: [Time.create('10:00').value as Time],
        },
      ],
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(DuplicatedAvailabilityDayError)
  })

  test('Deve retornar erro se houver horário repetido no mesmo dia', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const result = await updatePsychologistAvailabilitiesUseCase.execute({
      psychologistId: psychologist.id,
      availabilities: [
        {
          weekDay: WeekDay.create(WeekDayTypes.TUESDAY).value as WeekDay,
          timeSlots: [Time.create('11:00').value as Time, Time.create('11:00').value as Time],
        },
      ],
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(DuplicatedAvailabilityTimeError)
  })
})
