import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { crpFormatter } from './crp.formatter'
import { crpToString } from './crp.to-string'
import { isCrpValid } from './crp.validator'

export class Crp extends StringValueObject {
  public isValid(value: string): boolean {
    return isCrpValid(value)
  }

  public toString(): string {
    return crpToString(this.value)
  }

  public format(value: string): string {
    return crpFormatter(value)
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, Crp> {
    try {
      const vo = new Crp(value, 'Crp')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
