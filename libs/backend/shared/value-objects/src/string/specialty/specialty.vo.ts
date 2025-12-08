import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { isSpecialtyValid } from './specialty.validator'

export class Specialty extends StringValueObject {
  public isValid(value: string): boolean {
    return isSpecialtyValid(value)
  }

  public toString(): string {
    return this.value
  }

  public format(value: string): string {
    return value.trim()
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, Specialty> {
    try {
      const vo = new Specialty(value, 'Specialty')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
