import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

export class CepValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    return !input[this.field] || isValidCep(input[this.field] as string)
      ? null
      : new Error('CEP inválido')
  }
}

export function isValidCep(value: string): boolean {
  return value.length === 8
}
