import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { isConsultationStatusValid } from './consultation-status.validator'

export enum ConsultationStatusTypes {
  AWAITING_PAYMENT = 'awaiting_payment',
  SCHEDULED = 'scheduled',
  COMPLETED = 'completed',
  CANCELED = 'canceled',
}

export class ConsultationStatus extends StringValueObject {
  public isValid(value: string): boolean {
    return isConsultationStatusValid(value)
  }

  public format(value: string): string {
    return value.trim().toLowerCase()
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, ConsultationStatus> {
    try {
      const vo = new ConsultationStatus(value, 'ConsultationStatus')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
