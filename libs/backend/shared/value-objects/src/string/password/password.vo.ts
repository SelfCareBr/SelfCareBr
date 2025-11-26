import * as crypto from 'node:crypto'

import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { isPasswordValid } from './password.validator'

export class Password extends StringValueObject {
  public isValid(value: string): boolean {
    return isPasswordValid(value)
  }

  public format(value: string): string {
    return value
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, Password> {
    try {
      const vo = new Password(value, 'Password')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }

  public static generateRandomPassword(): string {
    return '1Aa' + crypto.randomBytes(13).toString('hex')
  }
}
