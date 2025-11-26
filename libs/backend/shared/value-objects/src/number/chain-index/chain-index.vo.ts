import { Either, left, right } from '@shared/contracts'

import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { NumberValueObject } from '../number-value-object'
import { isChainIndexValid } from './chain-index.validator'

export class ChainIndex extends NumberValueObject {
  public isValid(value: number): boolean {
    return isChainIndexValid(value)
  }

  public toString(): string {
    return this.value.toString()
  }

  public static create(value: number): Either<ValueObjectValueInvalidError, ChainIndex> {
    try {
      const vo = new ChainIndex(value, 'ChainIndex')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
