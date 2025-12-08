import { isWalletTransactionTypeValid } from './wallet-transaction-type.validator'
import { WalletTransactionTypeTypes } from './wallet-transaction-type.vo'

describe('wallet-transaction-type.validator', () => {
  test('should validate allowed types', () => {
    expect(isWalletTransactionTypeValid(WalletTransactionTypeTypes.DEPOSIT)).toBe(true)
    expect(isWalletTransactionTypeValid(WalletTransactionTypeTypes.TRANSFER)).toBe(true)
    expect(isWalletTransactionTypeValid(WalletTransactionTypeTypes.WITHDRAW)).toBe(true)
  })

  test('should invalidate other values', () => {
    expect(isWalletTransactionTypeValid('invalid')).toBe(false)
    expect(isWalletTransactionTypeValid('')).toBe(false)
  })
})
