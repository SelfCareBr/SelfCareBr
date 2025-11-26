import { CreditCardNumberInvalidError } from '@frontend/common/errors'
import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

export class CreditCardNumberValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    return !input[this.field] || isCreditCardNumberValid(input[this.field] as string)
      ? null
      : new CreditCardNumberInvalidError()
  }
}

function isCreditCardNumberValid(value: string) {
  if (/[^0-9-\s]+/.test(value)) return false

  let nCheck = 0,
    bEven = false
  value = value.replace(/\D/g, '')

  if (value.length < 13 || value.length > 19) return false

  for (let n = value.length - 1; n >= 0; n--) {
    const cDigit = value.charAt(n)
    let nDigit = parseInt(cDigit, 10)

    if (bEven && (nDigit *= 2) > 9) nDigit -= 9

    nCheck += nDigit
    bEven = !bEven
  }

  return nCheck % 10 === 0
}
