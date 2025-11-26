import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'
import { t } from 'i18next'

const MIN_ONE_FAMILY_NAME_REGEX = /^[^\s]+\s+[^\s]+.*$/

export class FamilyNameValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(field: ValidationData): Error | null {
    return !field[this.field] || MIN_ONE_FAMILY_NAME_REGEX.test(field[this.field] as string)
      ? null
      : new Error(t('errors.invalid-family-name'))
  }
}
