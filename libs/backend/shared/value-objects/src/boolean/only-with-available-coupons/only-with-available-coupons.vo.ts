import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { BooleanValueObject } from '../boolean-value-object'

export class OnlyWithAvailableCoupons extends BooleanValueObject {
  public isValid(value: boolean): boolean {
    return typeof value === 'boolean'
  }

  public static create(
    value: boolean
  ): Either<ValueObjectValueInvalidError, OnlyWithAvailableCoupons> {
    try {
      const vo = new OnlyWithAvailableCoupons(value, 'OnlyWithAvailableCoupons')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)
      return left(new ValueObjectValueInvalidError(String(value), this.name))
    }
  }
}
