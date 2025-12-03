import { Time, WeekDay, WeekDayTypes } from '@backend/shared/value-objects'

import { PsychologistAvailability } from '.'

type PsychologistAvailabilityOverrides = {
  weekDay?: WeekDayTypes | string
  timeSlots?: string[]
}

export function createFakePsychologistAvailability(
  overrides?: PsychologistAvailabilityOverrides
): PsychologistAvailability {
  const weekDay = overrides?.weekDay ?? WeekDayTypes.MONDAY
  const timeSlots = overrides?.timeSlots ?? ['09:00', '14:00']

  return PsychologistAvailability.create({
    weekDay: WeekDay.create(weekDay).value as WeekDay,
    timeSlots: timeSlots.map((slot) => Time.create(slot).value as Time),
  })
}
