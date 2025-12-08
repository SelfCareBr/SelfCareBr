import { Uuid, Time, WeekDay } from '@backend/shared/value-objects'
import { PsychologistAvailabilityModel } from '@prisma/client'

import {
  PsychologistAvailability,
  PsychologistAvailability as PsychologistAvailabilityEntity,
} from '../../../../domain/entities'

type PsychologistAvailabilityInput = {
  psychologistAvailabilityEntity: PsychologistAvailability
  psychologistId: Uuid
}

export class PsychologistAvailabilityMapper {
  static toModel({
    psychologistAvailabilityEntity,
    psychologistId,
  }: PsychologistAvailabilityInput): PsychologistAvailabilityModel {
    return {
      psychologistId: psychologistId.value,
      weekDay: psychologistAvailabilityEntity.weekDay,
      timeSlots: psychologistAvailabilityEntity.timeSlots,
    }
  }

  static toDomain(model: PsychologistAvailabilityModel): PsychologistAvailabilityEntity {
    const { timeSlots, weekDay } = model

    const weekDayProps = WeekDay.create(weekDay).value as WeekDay
    const timeSlotsProps = timeSlots.map((slot) => Time.create(slot).value as Time)

    return PsychologistAvailabilityEntity.create({
      timeSlots: timeSlotsProps,
      weekDay: weekDayProps,
    })
  }
}
