import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

const VALID_TRADING_NAME_REGEX = /^[\p{L}\p{N}\s.,'´/&-]{3,}$/u

export class TradingNameValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    const tradingName = input[this.field] as string

    if (!input[this.field]) return null

    if (!VALID_TRADING_NAME_REGEX.test(tradingName) || hasInvalidChars(tradingName)) {
      return new Error('Nome Fantasia inválido')
    }

    return null
  }
}

function hasInvalidChars(tradingName: string) {
  return (
    tradingName.includes('[') ||
    tradingName.includes(']') ||
    tradingName.includes('`') ||
    tradingName.includes('\\')
  )
}
