import { isWalletTransactionStatusValid } from './wallet-transaction-status.validator'
import { WalletTransactionStatusTypes } from './wallet-transaction-status.vo'

describe('wallet-transaction-status.validator', () => {
  test('should validate allowed status', () => {
    expect(isWalletTransactionStatusValid(WalletTransactionStatusTypes.PENDING)).toBe(true)
    expect(isWalletTransactionStatusValid(WalletTransactionStatusTypes.COMPLETED)).toBe(true)
    expect(isWalletTransactionStatusValid(WalletTransactionStatusTypes.FAILED)).toBe(true)
  })

  test('should invalidate other values', () => {
    expect(isWalletTransactionStatusValid('invalid')).toBe(false)
    expect(isWalletTransactionStatusValid('')).toBe(false)
  })
})
