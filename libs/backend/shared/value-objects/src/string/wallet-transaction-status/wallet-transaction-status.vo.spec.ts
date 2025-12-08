import {
  WalletTransactionStatus,
  WalletTransactionStatusTypes,
} from './wallet-transaction-status.vo'

describe('WalletTransactionStatus', () => {
  test('should create valid value object', () => {
    const vo = WalletTransactionStatus.create(WalletTransactionStatusTypes.PENDING)
      .value as WalletTransactionStatus

    expect(vo.value).toBe(WalletTransactionStatusTypes.PENDING)
  })

  test('should reject invalid value', () => {
    const result = WalletTransactionStatus.create('invalid')

    expect(result.isLeft()).toBe(true)
  })
})
