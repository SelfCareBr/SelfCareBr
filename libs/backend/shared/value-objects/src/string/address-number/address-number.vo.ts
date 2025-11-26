import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { addressNumberFormatter } from './address-number.formatter'
import { isAddressNumberValid } from './address-number.validator'

export class AddressNumber extends StringValueObject {
  public isValid(value: string): boolean {
    return isAddressNumberValid(value)
  }

  public format(value: string): string {
    return addressNumberFormatter(value)
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, AddressNumber> {
    try {
      const vo = new AddressNumber(value, 'AddressNumber')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)
      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
