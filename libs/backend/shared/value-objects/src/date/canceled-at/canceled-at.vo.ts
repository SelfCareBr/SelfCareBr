import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { DateValueObject } from '../date-value-object'

export class CanceledAt extends DateValueObject {
  public isValid(): boolean {
    return true
  }

  public static create(value: Date): Either<ValueObjectValueInvalidError, CanceledAt> {
    try {
      const vo = new CanceledAt(value, 'CanceledAt')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
