import { RequiredFieldError } from '@frontend/common/errors'
import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

export class RequiredFieldValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    return input[this.field] ? null : new RequiredFieldError()
  }
}
