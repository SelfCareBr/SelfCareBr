import { MinCharactersError } from '@frontend/common/errors'
import { FieldValidator, ValidationData } from '@frontend/common/validation/protocols'

export class MinValidator implements FieldValidator {
  constructor(
    readonly field: string,
    readonly min: number
  ) {}

  validate(input: ValidationData): Error | null {
    const value = input[this.field]

    if (value !== 0 && !value) return null

    if (typeof value === 'number') {
      if (value < this.min) {
        return new Error(`O valor mínimo é ${this.min}`)
      }
      return null
    }

    if (typeof value === 'string') {
      if (value.length < this.min) {
        return new MinCharactersError(this.min)
      }

      return null
    }

    return new Error('Tipo do campo inválido')
  }
}
