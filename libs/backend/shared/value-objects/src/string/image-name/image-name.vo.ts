import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { isImageNameValid } from './image-name.validator'
export class ImageName extends StringValueObject {
  public isValid(value: string): boolean {
    return isImageNameValid(value)
  }

  public format(value: string): string {
    return value
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, ImageName> {
    try {
      const vo = new ImageName(value, 'ImageName')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
