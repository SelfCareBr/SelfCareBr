import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { NumberValueObject } from '../number-value-object'
import { isPriceRangeValid } from './price-range.validator'

export class PriceRange extends NumberValueObject {
  public isValid(value: number): boolean {
    return isPriceRangeValid(value)
  }

  public toString(): string {
    return this.value.toString()
  }

  public static create(value: number): Either<ValueObjectValueInvalidError, PriceRange> {
    try {
      const vo = new PriceRange(value, 'PriceRange')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)
      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
