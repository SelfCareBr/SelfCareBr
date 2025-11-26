import { FieldValidator, Validation, ValidationData } from '@frontend/common/validation/protocols'

export class ValidationComposite implements Validation {
  private constructor(private readonly validators: FieldValidator[]) {}

  static build(...validators: FieldValidator[]): ValidationComposite {
    return new ValidationComposite(validators)
  }

  validate(input: ValidationData): ValidationData {
    const errors: Record<string, string> = {}
    Object.keys(input).forEach((fieldName) => {
      const validators = this.validators.filter((v) => v.field === fieldName)
      for (const validator of validators) {
        const error = validator.validate(input)
        if (error) {
          errors[fieldName] = error.message
          return
        }
      }
    })

    if (Object.values(errors).length > 0) {
      throw errors
    }

    return input
  }
}
