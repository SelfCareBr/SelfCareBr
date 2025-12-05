import {
  Currency,
  CreatedAt,
  UpdatedAt,
  Uuid,
  WalletTransactionStatus,
  WalletTransactionStatusTypes,
  WalletTransactionType,
  WalletTransactionTypeTypes,
} from '@backend/shared/value-objects'

import { WalletTransaction } from './wallet-transaction.entity'
import { createFakeWalletTransaction } from './wallet-transaction.entity.fake'

const VALID_ID = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
const VALID_CREATED_AT = new Date('2023-01-01T00:00:00.000Z')
const VALID_UPDATED_AT = new Date('2023-01-02T00:00:00.000Z')

describe('WalletTransaction Entity', () => {
  test('should create new wallet transaction', () => {
    const type = WalletTransactionType.create(WalletTransactionTypeTypes.DEPOSIT)
      .value as WalletTransactionType
    const status = WalletTransactionStatus.create(WalletTransactionStatusTypes.PENDING)
      .value as WalletTransactionStatus
    const amount = Currency.create(1500).value as Currency
    const sourceWalletId = Uuid.create('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb').value as Uuid
    const destinationWalletId = Uuid.create('cccccccc-cccc-cccc-cccc-cccccccccccc').value as Uuid
    const referenceId = Uuid.create('11111111-1111-1111-1111-111111111111').value as Uuid

    const walletTransaction = WalletTransaction.create({
      props: {
        type,
        status,
        amount,
        sourceWalletId,
        destinationWalletId,
        referenceId,
        errorMessage: null,
      },
      id: null,
      createdAt: null,
      updatedAt: null,
    })

    expect(walletTransaction.id).toBeDefined()
    expect(walletTransaction.createdAt).toBeDefined()
    expect(walletTransaction.updatedAt).toBeDefined()
    expect(walletTransaction.type).toEqual(type.value)
    expect(walletTransaction.amount).toEqual(amount.value)
    expect(walletTransaction.status).toEqual(status.value)
    expect(walletTransaction.sourceWalletId).toEqual(sourceWalletId.value)
    expect(walletTransaction.destinationWalletId).toEqual(destinationWalletId.value)
    expect(walletTransaction.referenceId).toEqual(referenceId.value)
  })

  test('should hydrate wallet transaction with provided ids and dates', () => {
    const type = WalletTransactionType.create(WalletTransactionTypeTypes.TRANSFER)
      .value as WalletTransactionType
    const status = WalletTransactionStatus.create(WalletTransactionStatusTypes.PENDING)
      .value as WalletTransactionStatus
    const amount = Currency.create(2500).value as Currency
    const id = Uuid.create(VALID_ID).value as Uuid
    const createdAt = CreatedAt.create(VALID_CREATED_AT).value as CreatedAt
    const updatedAt = UpdatedAt.create(VALID_UPDATED_AT).value as UpdatedAt
    const walletId = Uuid.create('dddddddd-dddd-dddd-dddd-dddddddddddd').value as Uuid

    const walletTransaction = WalletTransaction.create({
      props: {
        type,
        status,
        amount,
        sourceWalletId: walletId,
        destinationWalletId: walletId,
        referenceId: null,
        errorMessage: null,
      },
      id,
      createdAt,
      updatedAt,
    })

    expect(walletTransaction.id.value).toEqual(VALID_ID)
    expect(walletTransaction.createdAt).toEqual(createdAt)
    expect(walletTransaction.updatedAt).toEqual(updatedAt)
  })

  test('should mark transaction as completed and update timestamp', () => {
    const transaction = createFakeWalletTransaction({
      status: WalletTransactionStatusTypes.PENDING,
    })
    const previousUpdatedAt = transaction.updatedAt

    transaction.markCompleted()

    expect(transaction.status).toBe(WalletTransactionStatusTypes.COMPLETED)
    expect(transaction.updatedAt.value.getTime()).toBeGreaterThanOrEqual(
      previousUpdatedAt.value.getTime()
    )
  })

  test('should mark transaction as failed with reason', () => {
    const transaction = createFakeWalletTransaction({
      status: WalletTransactionStatusTypes.PENDING,
    })

    transaction.markFailed('insufficient funds')

    expect(transaction.status).toBe(WalletTransactionStatusTypes.FAILED)
    expect(transaction.errorMessage).toBe('insufficient funds')
  })

  test('should transform to presentation', () => {
    const transaction = createFakeWalletTransaction({
      referenceId: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
      sourceWalletId: 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
      destinationWalletId: 'ffffffff-ffff-ffff-ffff-ffffffffffff',
      amount: 500,
      status: WalletTransactionStatusTypes.PENDING,
      type: WalletTransactionTypeTypes.WITHDRAW,
    })

    const result = transaction.toPresentation()

    expect(result).toMatchObject({
      id: transaction.id.value,
      type: WalletTransactionTypeTypes.WITHDRAW,
      status: WalletTransactionStatusTypes.PENDING,
      amount: 500,
      sourceWalletId: transaction.sourceWalletId,
      destinationWalletId: transaction.destinationWalletId,
      referenceId: transaction.referenceId,
      errorMessage: null,
    })
  })
})
