import { isCnpjValid, isCpfValid } from '@frontend/common/utils'
import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

export class CpfOrCnpjValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    const cnpjOrCpfField = input[this.field] as string

    if (!cnpjOrCpfField) {
      return new Error('Campo Vazio')
    }

    if (isCpfValid(cnpjOrCpfField) || isCnpjValid(cnpjOrCpfField)) {
      return null
    }

    return new Error('CNPJ ou CPF inválidos')
  }
}
