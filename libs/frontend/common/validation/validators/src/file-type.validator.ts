import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

export class FileTypeValidator implements FieldValidator {
  constructor(readonly field: string) {}

  validate(input: ValidationData): Error | null {
    if (!input[this.field]) return null

    const sizeMb = (input[this.field] as File).size / 10 ** 6

    if (isNaN(sizeMb)) return null

    return sizeMb <= 10 ? null : new Error('O tamanho do arquivo ultrapassa a 10Mb')
  }
}
