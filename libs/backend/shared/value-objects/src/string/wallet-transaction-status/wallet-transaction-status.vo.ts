import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { isWalletTransactionStatusValid } from './wallet-transaction-status.validator'

export enum WalletTransactionStatusTypes {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export class WalletTransactionStatus extends StringValueObject {
  public isValid(value: string): boolean {
    return isWalletTransactionStatusValid(value)
  }

  public format(value: string): string {
    return value.trim().toLowerCase()
  }

  public toString(): string {
    return this.value
  }

  public static create(
    value: string
  ): Either<ValueObjectValueInvalidError, WalletTransactionStatus> {
    try {
      const vo = new WalletTransactionStatus(value, 'WalletTransactionStatus')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
