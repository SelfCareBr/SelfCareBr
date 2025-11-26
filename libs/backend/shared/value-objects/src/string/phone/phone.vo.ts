import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { phoneFormatter } from './phone.formatter'
import { phoneToString } from './phone.to-string'
import { isPhoneValid } from './phone.validator'

export const ANONYMIZED_PHONE = '0000000000000'

export class Phone extends StringValueObject {
  public isValid(value: string): boolean {
    return isPhoneValid(value)
  }

  public format(value: string): string {
    return phoneFormatter(value)
  }

  public toString(): string {
    return phoneToString(this.value)
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, Phone> {
    try {
      const vo = new Phone(value, 'Phone')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
