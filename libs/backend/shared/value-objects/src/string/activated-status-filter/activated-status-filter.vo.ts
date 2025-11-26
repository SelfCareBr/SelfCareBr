import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { isActivatedStatusFilterValid } from './activated-status-filter.validator'

export enum ActivatedStatusFilterTypes {
  ONLY_ACTIVATED = 'only_activated',
  ONLY_DEACTIVATED = 'only_deactivated',
  BOTH = 'both',
}

export class ActivatedStatusFilter extends StringValueObject {
  public isValid(value: string): boolean {
    return isActivatedStatusFilterValid(value)
  }

  public format(value: string): string {
    return value
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, ActivatedStatusFilter> {
    try {
      const vo = new ActivatedStatusFilter(value, 'ActivatedStatusFilter')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
