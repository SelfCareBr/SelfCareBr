import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

const VALID_NUMBER_REGEX = /^\d+$/

export class NumberValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    const number = input[this.field] as number

    if (!input[this.field]) return null

    if (!VALID_NUMBER_REGEX.test(number.toString()) || hasInvalidChars(number.toString())) {
      return new Error('Número inválido')
    }

    return null
  }
}

function hasInvalidChars(number: string) {
  return (
    number.includes('[') || number.includes(']') || number.includes('`') || number.includes('\\')
  )
}
