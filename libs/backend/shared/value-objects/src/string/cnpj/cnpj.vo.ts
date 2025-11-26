import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { cnpjFormatter } from './cnpj.formatter'
import { cnpjToString } from './cnpj.to-string'
import { isCnpjValid } from './cnpj.validator'

export class Cnpj extends StringValueObject {
  public isValid(value: string): boolean {
    return isCnpjValid(value)
  }

  public format(value: string): string {
    return cnpjFormatter(value)
  }

  public toString(): string {
    return cnpjToString(this.value)
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, Cnpj> {
    try {
      const vo = new Cnpj(value, 'Cnpj')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }

  public static generateRandomCNPJ(): string {
    const randomNumbers = () => Math.floor(Math.random() * 9)

    const cnpjBase = Array.from({ length: 8 }, randomNumbers).concat([0, 0, 0, 1])

    const calculateDigit = (base: number[], weights: number[]): number => {
      const sum = base.reduce((acc, num, idx) => acc + num * weights[idx], 0)
      const remainder = sum % 11
      return remainder < 2 ? 0 : 11 - remainder
    }

    const firstWeights = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    const secondWeights = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]

    const firstDigit = calculateDigit(cnpjBase, firstWeights)
    const secondDigit = calculateDigit([...cnpjBase, firstDigit], secondWeights)

    const cnpj = [...cnpjBase, firstDigit, secondDigit].join('')

    return cnpj.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')
  }
}
