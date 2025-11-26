import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { isObjectTypeValid } from './objective-type.validator'

export enum ConfirmationCodeObjectiveTypes {
  SIGNUP = 'signup',
  UPDATE = 'update',
  SIGNIN = 'signin',
  FORGOT_PASSWORD = 'forgotPassword',
  DELETE = 'delete',
}

export class ObjectiveType extends StringValueObject {
  public isValid(value: string): boolean {
    return isObjectTypeValid(value)
  }

  public format(value: string): string {
    return value
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, ObjectiveType> {
    try {
      const vo = new ObjectiveType(value, 'ObjectiveType')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
