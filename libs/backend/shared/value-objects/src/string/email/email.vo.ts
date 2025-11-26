import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { isEmailValid } from './email.validator'

export class Email extends StringValueObject {
  public isValid(email: string): boolean {
    return isEmailValid(email)
  }

  public format(email: string): string {
    return email.trim().replaceAll(' ', '').toLowerCase()
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, Email> {
    try {
      const vo = new Email(value, 'Email')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
