import { CreditCardExpirationInvalid } from '@frontend/common/errors'
import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

export class CreditCardExpirationValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    return !input[this.field] || isValidExpirationDate(input[this.field] as string)
      ? null
      : new CreditCardExpirationInvalid()
  }
}

function isValidExpirationDate(value: string): boolean {
  const regex = /^(0[1-9]|1[0-2])\/\d{2}$/
  if (!regex.test(value)) return false

  const [monthStr, yearStr] = value.split('/')
  const month = parseInt(monthStr, 10)
  const year = parseInt(`20${yearStr}`, 10)

  const now = new Date()
  const currentMonth = now.getMonth() + 1
  const currentYear = now.getFullYear()

  if (year < currentYear) return false
  if (year === currentYear && month < currentMonth) return false

  return true
}
