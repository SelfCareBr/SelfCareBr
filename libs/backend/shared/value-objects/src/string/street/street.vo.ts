import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { streetFormatter } from './street.formatter'
import { isStreetValid } from './street.validator'

export class AddressStreet extends StringValueObject {
  public isValid(value: string): boolean {
    return isStreetValid(value)
  }

  public format(value: string): string {
    return streetFormatter(value)
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, AddressStreet> {
    try {
      const vo = new AddressStreet(value, 'AddressStreet')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)
      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
