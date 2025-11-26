import { isCpfValid } from '@frontend/common/utils'
import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

export class CpfValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    return !input[this.field] || isCpfValid(input[this.field] as string)
      ? null
      : new Error('CPF Inválido')
  }
}
