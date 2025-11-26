import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { NumberValueObject } from '../number-value-object'
import { isImageRotationValid } from './image-rotation.validator'

export class ImageRotation extends NumberValueObject {
  public isValid(value: number): boolean {
    return isImageRotationValid(value)
  }

  public toString(): string {
    return this.value.toString()
  }

  public static create(value: number): Either<ValueObjectValueInvalidError, ImageRotation> {
    try {
      const vo = new ImageRotation(value, 'ImageRotation')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
