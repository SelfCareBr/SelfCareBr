import { InvalidNameError } from '@frontend/common/errors'
import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

const VALID_NAME_REGEX = /^[\p{L}'-]{2,}(?:\s{0,}[\p{L}\p{N}'-]{0,}){0,}$/u

export class NameValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    const name = input[this.field] as string

    if (!input[this.field]) return null

    if (!VALID_NAME_REGEX.test(name) || hasInvalidChars(name)) {
      return new InvalidNameError()
    }

    return null
  }
}

function hasInvalidChars(name: string) {
  return name.includes('[') || name.includes(']') || name.includes('`') || name.includes('\\')
}
