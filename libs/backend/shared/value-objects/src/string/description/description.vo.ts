import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { descriptionFormatter } from './description.formatter'
import { isDescriptionValid } from './description.validator'

export class Description extends StringValueObject {
  public isValid(value: string): boolean {
    return isDescriptionValid(value)
  }

  public format(value: string): string {
    return descriptionFormatter(value)
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, Description> {
    try {
      const vo = new Description(value, 'Description')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)
      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
