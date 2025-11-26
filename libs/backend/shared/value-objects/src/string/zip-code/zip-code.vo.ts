import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { zipCodeFormatter } from './zip-code.formatter'
import { isZipCodeValid } from './zip-code.validator'

export class AddressZipCode extends StringValueObject {
  public isValid(value: string): boolean {
    return isZipCodeValid(value)
  }

  public format(value: string): string {
    return zipCodeFormatter(value)
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, AddressZipCode> {
    try {
      const vo = new AddressZipCode(value, 'AddressZipCode')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)
      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
