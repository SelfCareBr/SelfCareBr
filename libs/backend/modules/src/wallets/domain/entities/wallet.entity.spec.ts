import { CreatedAt, Currency, UpdatedAt, Uuid } from '@backend/shared/value-objects'

import { Wallet, WalletProps, createFakeWallet } from '.'

const VALID_ID = Uuid.create('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa').value as Uuid
const VALID_CREATED_AT = CreatedAt.create(new Date()).value as CreatedAt
const VALID_UPDATED_AT = UpdatedAt.create(new Date()).value as UpdatedAt

describe('Entity - Wallet', () => {
  let props: WalletProps

  beforeEach(() => {
    props = {
      balance: Currency.create(1500).value as Currency,
    }
  })

  test('Constructor sem dados para a abstract entity', () => {
    const wallet = Wallet.create({
      id: null,
      props,
      createdAt: null,
      updatedAt: null,
    })

    expect(wallet.id).toBeDefined()
    expect(wallet.createdAt).toBeDefined()
    expect(wallet.updatedAt).toBeDefined()
    expect(wallet.balance).toEqual(props.balance.value)
  })

  test('Constructor com dados para a abstract entity', () => {
    const wallet = Wallet.create({
      props,
      id: VALID_ID,
      createdAt: VALID_CREATED_AT,
      updatedAt: VALID_UPDATED_AT,
    })

    expect(wallet.id).toEqual(VALID_ID)
    expect(wallet.createdAt).toEqual(VALID_CREATED_AT)
    expect(wallet.updatedAt).toEqual(VALID_UPDATED_AT)
    expect(wallet.balance).toEqual(props.balance.value)
  })

  test('toPresentation', () => {
    const wallet = createFakeWallet({ balance: 2500 })

    const result = wallet.toPresentation()

    expect(result).toEqual({
      id: wallet.id.value,
      balance: wallet.balance,
      createdAt: wallet.createdAt.value.toISOString(),
      updatedAt: wallet.updatedAt.value.toISOString(),
    })
  })

  test('updateBalance', () => {
    const wallet = createFakeWallet({ balance: 500 })
    const previousUpdatedAt = wallet.updatedAt

    const newBalance = Currency.create(2750).value as Currency
    wallet.updateBalance(newBalance)

    expect(wallet.balance).toEqual(newBalance.value)
    expect(wallet.updatedAt.value.getTime()).toBeGreaterThanOrEqual(
      previousUpdatedAt.value.getTime()
    )
  })
})
