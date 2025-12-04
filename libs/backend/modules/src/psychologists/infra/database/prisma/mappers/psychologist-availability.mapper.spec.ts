import { WeekDayTypes } from '@backend/shared/value-objects'

import {
  createFakePsychologist,
  createFakePsychologistAvailability,
} from '../../../../domain/entities'
import { PsychologistAvailabilityMapper } from './psychologist-availability.mapper'

describe('Mapper - PsychologistAvailability', () => {
  test('toModel', () => {
    const entity = createFakePsychologistAvailability({
      timeSlots: ['09:00', '14:00'],
      weekDay: WeekDayTypes.MONDAY,
    })
    const psychologist = createFakePsychologist({ availabilities: [entity] })

    const result = PsychologistAvailabilityMapper.toModel({
      psychologistAvailabilityEntity: entity,
      psychologistId: psychologist.id,
    })

    expect(result).toEqual({
      psychologistId: psychologist.id.value,
      weekDay: entity.weekDay,
      timeSlots: entity.timeSlots,
    })
  })

  test('toDomain', () => {
    const entity = createFakePsychologistAvailability({
      timeSlots: ['09:00', '14:00'],
      weekDay: WeekDayTypes.MONDAY,
    })
    const psychologist = createFakePsychologist({ availabilities: [entity] })

    const baseModel = PsychologistAvailabilityMapper.toModel({
      psychologistAvailabilityEntity: entity,
      psychologistId: psychologist.id,
    })

    const result = PsychologistAvailabilityMapper.toDomain(baseModel)

    expect(result).toEqual(entity)
  })
})
