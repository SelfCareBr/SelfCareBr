import { isCnpjValid } from '@frontend/common/utils'
import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

export class CnpjValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    return !input[this.field] || isCnpjValid(input[this.field] as string)
      ? null
      : new Error('CNPJ Inválido')
  }
}
