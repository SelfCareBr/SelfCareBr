import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

export class AccessKeyValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    const value = input[this.field]

    if (!value) return null

    if (!isInvoiceAccessKeyValid(value as string)) return new Error('Chave de Acesso inválida')

    return null
  }
}

export function isInvoiceAccessKeyValid(invoiceAccessKey: string) {
  if (!isValidSize(invoiceAccessKey)) return false
  return true
}

function isValidSize(invoiceAccessKey: string): boolean {
  return invoiceAccessKey.length === 44
}
