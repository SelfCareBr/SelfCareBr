import { Relation } from '@backend/shared/entity'
import { Time, WeekDay } from '@backend/shared/value-objects'

export type PsychologistAvailabilityProps = {
  weekDay: WeekDay
  timeSlots: Time[]
}

export type PsychologistAvailabilityPresentation = {
  weekDay: string
  timeSlots: string[]
}

export class PsychologistAvailability extends Relation {
  private props: PsychologistAvailabilityProps

  private constructor(props: PsychologistAvailabilityProps) {
    super()
    this.props = props
  }

  get weekDay() {
    return this.props.weekDay.value
  }

  get timeSlots() {
    return this.props.timeSlots.map((slot) => slot.value)
  }

  toPresentation(): PsychologistAvailabilityPresentation {
    return {
      weekDay: this.weekDay,
      timeSlots: this.timeSlots,
    }
  }

  updateWeekDay(weekDay: WeekDay): void {
    this.props.weekDay = weekDay
  }

  updateTimeSlots(timeSlots: Time[]): void {
    this.props.timeSlots = timeSlots
  }

  static create(props: PsychologistAvailabilityProps): PsychologistAvailability {
    return new PsychologistAvailability(props)
  }
}
