import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'
import { t } from 'i18next'

export class ContainsNumberValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    const value = input[this.field] as string

    if (!input[this.field]) return null

    const hasDigit = /\d/.test(value)

    if (!hasDigit) {
      return new Error(t('errors.invalid-password'))
    }

    return null
  }
}
