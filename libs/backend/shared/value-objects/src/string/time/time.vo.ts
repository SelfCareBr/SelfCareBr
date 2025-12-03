import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { isTimeValid } from './time.validator'

export class Time extends StringValueObject {
  public isValid(value: string): boolean {
    return isTimeValid(value)
  }

  public format(value: string): string {
    return value.trim()
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, Time> {
    try {
      const vo = new Time(value, 'Time')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
