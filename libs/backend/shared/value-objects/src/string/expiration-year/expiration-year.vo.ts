import { Either, left, right } from '@shared/contracts'

import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { isExpirationYearValid } from './expiration-year.validator'

export class ExpirationYear extends StringValueObject {
  public isValid(value: string): boolean {
    return isExpirationYearValid(value)
  }

  public format(value: string): string {
    return value
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, ExpirationYear> {
    try {
      const vo = new ExpirationYear(value, 'ExpirationYear')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
