import { WalletTransactionType, WalletTransactionTypeTypes } from './wallet-transaction-type.vo'

describe('WalletTransactionType', () => {
  test('should create valid value object', () => {
    const vo = WalletTransactionType.create(WalletTransactionTypeTypes.DEPOSIT)
      .value as WalletTransactionType

    expect(vo.value).toBe(WalletTransactionTypeTypes.DEPOSIT)
  })

  test('should reject invalid value', () => {
    const result = WalletTransactionType.create('invalid')

    expect(result.isLeft()).toBe(true)
  })
})
