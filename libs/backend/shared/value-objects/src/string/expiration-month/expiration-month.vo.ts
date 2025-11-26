import { Either, left, right } from '@shared/contracts'

import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { isExpirationMonthValid } from './expiration-month.validator'

export class ExpirationMonth extends StringValueObject {
  public isValid(value: string): boolean {
    return isExpirationMonthValid(value)
  }

  public format(value: string): string {
    return value
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, ExpirationMonth> {
    try {
      const vo = new ExpirationMonth(value, 'ExpirationMonth')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
