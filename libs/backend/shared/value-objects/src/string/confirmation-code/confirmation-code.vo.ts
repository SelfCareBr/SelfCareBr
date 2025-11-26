import * as crypto from 'node:crypto'

import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { isConfirmationCodeValid } from './confirmation-code.validator'

export class ConfirmationCode extends StringValueObject {
  public isValid(value: string): boolean {
    return isConfirmationCodeValid(value)
  }

  public format(value: string): string {
    return value
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, ConfirmationCode> {
    try {
      const vo = new ConfirmationCode(value, 'ConfirmationCode')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }

  public static generateRandomCode(): string {
    const n1 = crypto.randomInt(0, 9)
    const n2 = crypto.randomInt(0, 9)
    const n3 = crypto.randomInt(0, 9)
    const n4 = crypto.randomInt(0, 9)
    const n5 = crypto.randomInt(0, 9)
    const n6 = crypto.randomInt(0, 9)

    return `${n1}${n2}${n3}${n4}${n5}${n6}`
  }
}
