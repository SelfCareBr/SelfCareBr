import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { NumberValueObject } from '../number-value-object'
import { currencyToString } from './currency.to-string'
import { isCurrencyValid } from './currency.validator'

export class Currency extends NumberValueObject {
  public isValid(value: number): boolean {
    return isCurrencyValid(value)
  }

  public toString(): string {
    return currencyToString(this.value)
  }

  public static create(value: number): Either<ValueObjectValueInvalidError, Currency> {
    try {
      const vo = new Currency(value, 'Currency')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
