import { Either, left, right } from '@shared/contracts'

import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { isAddressTypeValid } from './address-type.validator'

export enum AddressTypes {
  RESIDENTIAL = 'RESIDENTIAL',
  COMERCIAL = 'COMERCIAL',
}

export class AddressType extends StringValueObject {
  public isValid(value: AddressTypes): boolean {
    return isAddressTypeValid(value)
  }

  public format(value: AddressTypes): AddressTypes {
    return value
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, AddressType> {
    try {
      const vo = new AddressType(value as AddressTypes, 'AddressType')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
