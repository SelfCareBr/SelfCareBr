import { InvalidPhoneError } from '@frontend/common/errors'
import { isPhoneValid } from '@frontend/common/utils'
import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

export class PhoneValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    const phone = input[this.field] as string

    if (!isPhoneValid(phone)) {
      return new InvalidPhoneError()
    }

    return null
  }
}
