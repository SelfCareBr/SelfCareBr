import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { addressComplementFormatter } from './address-complement.formatter'
import { isAddressComplementValid } from './address-complement.validator'

export class AddressComplement extends StringValueObject {
  public isValid(value: string): boolean {
    return isAddressComplementValid(value)
  }

  public format(value: string): string {
    return addressComplementFormatter(value)
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, AddressComplement> {
    try {
      const vo = new AddressComplement(value, 'AddressComplement')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)
      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
