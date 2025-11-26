import { isDescriptionValid } from '@frontend/common/utils'
import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

export class DescriptionValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    const description = input[this.field] as string

    const result = isDescriptionValid(description)

    if (result) {
      return new Error(result)
    }

    return null
  }
}
