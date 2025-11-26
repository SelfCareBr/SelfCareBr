import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { ObjectValueObject } from '../object-value-object'
import { timePeriodToString } from './time-period.to-string'
import { isTimePeriodValid } from './time-period.validator'

export type TimePeriodType = {
  start: string
  end: string
}

export class TimePeriod extends ObjectValueObject<TimePeriodType> {
  public isValid(value: TimePeriodType): boolean {
    return isTimePeriodValid(value)
  }

  public format(value: TimePeriodType): TimePeriodType {
    return value
  }

  public toString(): string {
    return timePeriodToString(this.value)
  }

  public static create(value: TimePeriodType): Either<ValueObjectValueInvalidError, TimePeriod> {
    try {
      const vo = new TimePeriod(value, 'TimePeriod')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
