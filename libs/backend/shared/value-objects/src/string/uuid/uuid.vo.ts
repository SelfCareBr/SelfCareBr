import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { isUUIDValid } from './uuid.validator'

export class Uuid extends StringValueObject {
  public isValid(value: string): boolean {
    return isUUIDValid(value)
  }

  public format(value: string): string {
    return value
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, Uuid> {
    try {
      const vo = new Uuid(value, 'Uuid')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
