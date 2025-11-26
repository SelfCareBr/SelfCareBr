import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { isEmailValid } from '../email/email.validator'
import { phoneFormatter } from '../phone/phone.formatter'
import { isPhoneValid } from '../phone/phone.validator'
import { StringValueObject } from '../string-value-object'

export class CodeConfirmationRecipient extends StringValueObject {
  public isValid(value: string): boolean {
    return isEmailValid(value) || isPhoneValid(value)
  }

  public getRecipientType(): 'email' | 'phone' {
    return isEmailValid(this.value) ? 'email' : 'phone'
  }

  public format(value: string): string {
    return isEmailValid(value)
      ? value.trim().replaceAll(' ', '').toLowerCase()
      : phoneFormatter(value)
  }

  public static create(
    value: string
  ): Either<ValueObjectValueInvalidError, CodeConfirmationRecipient> {
    try {
      const vo = new CodeConfirmationRecipient(value, 'CodeConfirmationRecipient')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
