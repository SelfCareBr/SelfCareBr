import { isEmailValid } from '@frontend/common/utils'
import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

export class EmailValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    const email = input[this.field] as string

    if (!isEmailValid(email)) {
      return new Error('Email Inválido')
    }

    return null
  }
}
