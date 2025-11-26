import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

export class EqualStringValidator implements FieldValidator {
  constructor(
    readonly field: string,
    readonly fieldToCompare: string,
    readonly errorMessage: string
  ) {}

  validate(input: ValidationData): Error | null {
    const validatingField = input[this.field] as string
    const fieldToCompare = input[this.fieldToCompare] as string

    if (!validatingField || !fieldToCompare) return null

    if (validatingField !== fieldToCompare) {
      return new Error(this.errorMessage)
    }

    return null
  }
}
