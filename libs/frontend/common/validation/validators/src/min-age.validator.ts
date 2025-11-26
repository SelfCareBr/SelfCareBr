import { parseDate } from '@frontend/common/utils'
import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'
import { differenceInYears } from 'date-fns/differenceInYears'
import { startOfDay } from 'date-fns/startOfDay'
import { t } from 'i18next'

import { isDateValid } from './date.validator'

export class MinAgeValidator implements FieldValidator {
  constructor(
    readonly field: string,
    readonly minAge: number
  ) {}

  validate(input: ValidationData): Error | null {
    const value = input[this.field] as string

    if (!value) return null

    if (!isDateValid(value)) return null

    const birthDate = parseDate(value, 'dd/MM/yyyy')
    const today = startOfDay(new Date())
    const birthStart = startOfDay(birthDate)

    const age = differenceInYears(today, birthStart)

    if (age < this.minAge) {
      return new Error(t('errors.min-age', { min: this.minAge }))
    }

    return null
  }
}
