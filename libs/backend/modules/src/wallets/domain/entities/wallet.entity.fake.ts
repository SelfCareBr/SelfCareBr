import { CreatedAt, Currency, UpdatedAt, Uuid } from '@backend/shared/value-objects'

import { Wallet } from './wallet.entity'

type WalletOverrides = {
  id?: string
  balance?: number
  createdAt?: Date
  updatedAt?: Date
}

export function createFakeWallet(overrides?: WalletOverrides): Wallet {
  const id = overrides?.id ?? null
  const balance = overrides?.balance ?? 0
  const createdAt = overrides?.createdAt ?? null
  const updatedAt = overrides?.updatedAt ?? null

  const balanceProps = Currency.create(balance).value as Currency
  const idProps = id ? (Uuid.create(id).value as Uuid) : null
  const createdAtProps = createdAt ? (CreatedAt.create(createdAt).value as CreatedAt) : null
  const updatedAtProps = updatedAt ? (UpdatedAt.create(updatedAt).value as UpdatedAt) : null

  return Wallet.create({
    props: {
      balance: balanceProps,
    },
    id: idProps,
    createdAt: createdAtProps,
    updatedAt: updatedAtProps,
  })
}
