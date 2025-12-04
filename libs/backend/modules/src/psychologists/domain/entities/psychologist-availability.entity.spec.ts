import { Time, WeekDay, WeekDayTypes } from '@backend/shared/value-objects'

import {
  createFakePsychologistAvailability,
  PsychologistAvailability,
  PsychologistAvailabilityProps,
} from '.'

describe('Relation - PsychologistAvailability', () => {
  let props: PsychologistAvailabilityProps

  beforeEach(() => {
    props = {
      weekDay: WeekDay.create(WeekDayTypes.MONDAY).value as WeekDay,
      timeSlots: [Time.create('09:00').value as Time, Time.create('14:00').value as Time],
    }
  })

  test('create e getters', () => {
    const availability = PsychologistAvailability.create(props)

    expect(availability.weekDay).toEqual(props.weekDay.value)
    expect(availability.timeSlots).toEqual(props.timeSlots.map((slot) => slot.value))
  })

  test('toPresentation', () => {
    const availability = createFakePsychologistAvailability()

    expect(availability.toPresentation()).toEqual({
      weekDay: availability.weekDay,
      timeSlots: availability.timeSlots,
    })
  })

  test('updateWeekDay e updateTimeSlots', () => {
    const availability = createFakePsychologistAvailability()
    const newWeekDay = WeekDay.create(WeekDayTypes.FRIDAY).value as WeekDay
    const newTimeSlots = [Time.create('10:00').value as Time]

    availability.updateWeekDay(newWeekDay)
    availability.updateTimeSlots(newTimeSlots)

    expect(availability.weekDay).toEqual(WeekDayTypes.FRIDAY)
    expect(availability.timeSlots).toEqual(['10:00'])
  })
})
