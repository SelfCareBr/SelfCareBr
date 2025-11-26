import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

const VALID_LEGAL_NAME_REGEX = /^[\p{L}\p{N}\s.,'´/&-]{3,}$/u

export class LegalNameValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    const legalName = input[this.field] as string

    if (!input[this.field]) return null

    if (!VALID_LEGAL_NAME_REGEX.test(legalName) || hasInvalidChars(legalName)) {
      return new Error('Razão Social inválida')
    }

    return null
  }
}

function hasInvalidChars(legalName: string) {
  return (
    legalName.includes('[') ||
    legalName.includes(']') ||
    legalName.includes('`') ||
    legalName.includes('\\')
  )
}
