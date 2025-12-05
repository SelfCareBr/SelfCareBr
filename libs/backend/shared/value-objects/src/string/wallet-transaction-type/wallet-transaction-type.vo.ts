import { Either, left, right } from '../../either'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { StringValueObject } from '../string-value-object'
import { isWalletTransactionTypeValid } from './wallet-transaction-type.validator'

export enum WalletTransactionTypeTypes {
  DEPOSIT = 'deposit',
  TRANSFER = 'transfer',
  WITHDRAW = 'withdraw',
}

export class WalletTransactionType extends StringValueObject {
  public isValid(value: string): boolean {
    return isWalletTransactionTypeValid(value)
  }

  public format(value: string): string {
    return value.trim().toLowerCase()
  }

  public toString(): string {
    return this.value
  }

  public static create(value: string): Either<ValueObjectValueInvalidError, WalletTransactionType> {
    try {
      const vo = new WalletTransactionType(value, 'WalletTransactionType')
      return right(vo)
    } catch (err) {
      if (err instanceof ValueObjectValueInvalidError) return left(err)

      return left(new ValueObjectValueInvalidError(value, this.name))
    }
  }
}
