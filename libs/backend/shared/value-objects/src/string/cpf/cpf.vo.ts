import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { cpfFormatter } from './cpf.formatter'
import { cpfToString } from './cpf.to-string'
import { isCpfValid } from './cpf.validator'

export const DELETED_CPF_INPUT = '00000000000'

export class Cpf extends StringValueObject {
  public isValid(value: string): boolean {
    return isCpfValid(value)
  }

  public format(value: string): string {
    return cpfFormatter(value)
  }

  public toString(): string {
    return cpfToString(this.value)
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, Cpf> {
    try {
      const vo = new Cpf(value, 'Cpf')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
