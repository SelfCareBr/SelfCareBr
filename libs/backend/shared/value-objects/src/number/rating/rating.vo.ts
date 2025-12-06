import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { NumberValueObject } from '../number-value-object'
import { isRatingValid } from './rating.validator'

export class Rating extends NumberValueObject {
  public isValid(value: number): boolean {
    return isRatingValid(value)
  }

  public format(value: number): number {
    return Math.round(value)
  }

  public toString(): string {
    return this.value.toString()
  }

  public static create(value: number): Either<ValueObjectValueInvalidError, Rating> {
    try {
      const vo = new Rating(value, 'Rating')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)
      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
