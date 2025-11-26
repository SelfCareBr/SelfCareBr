import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { neighborhoodFormatter } from './neighborhood.formatter'
import { isNeighborhoodValid } from './neighborhood.validator'

export class AddressNeighborhood extends StringValueObject {
  public isValid(value: string): boolean {
    return isNeighborhoodValid(value)
  }

  public format(value: string): string {
    return neighborhoodFormatter(value)
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, AddressNeighborhood> {
    try {
      const vo = new AddressNeighborhood(value, 'AddressNeighborhood')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)
      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
