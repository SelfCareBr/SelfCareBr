import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { ObjectValueObject } from '../object-value-object'
import { coordinateToString } from './coordinate.to-string'
import { isCoordinateValid } from './coordinate.validator'

export type CoordinateType = {
  latitude: number
  longitude: number
}

export class Coordinate extends ObjectValueObject<CoordinateType> {
  public isValid(value: CoordinateType): boolean {
    return isCoordinateValid(value)
  }

  public format(value: CoordinateType): CoordinateType {
    return value
  }

  public toString(): string {
    return coordinateToString(this.value)
  }

  public static create(value: CoordinateType): Either<ValueObjectValueInvalidError, Coordinate> {
    try {
      const vo = new Coordinate(
        { latitude: value.latitude, longitude: value.longitude },
        'Coordinate'
      )
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
