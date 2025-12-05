import {
  Currency,
  CreatedAt,
  Description,
  Uuid,
  UpdatedAt,
  WalletTransactionStatus,
  WalletTransactionStatusTypes,
  WalletTransactionType,
  WalletTransactionTypeTypes,
} from '@backend/shared/value-objects'
import { randomUUID } from 'node:crypto'

import { WalletTransaction } from './wallet-transaction.entity'

type WalletTransactionOverrides = {
  id?: string
  type?: WalletTransactionTypeTypes
  status?: WalletTransactionStatusTypes
  amount?: number
  sourceWalletId?: string | null
  destinationWalletId?: string | null
  referenceId?: string | null
  errorMessage?: string | null
  createdAt?: Date
  updatedAt?: Date
}

export function createFakeWalletTransaction(
  overrides?: WalletTransactionOverrides
): WalletTransaction {
  const id = overrides?.id ?? randomUUID()
  const type = overrides?.type ?? WalletTransactionTypeTypes.DEPOSIT
  const status = overrides?.status ?? WalletTransactionStatusTypes.PENDING
  const amount = overrides?.amount ?? 1000
  const sourceWalletId =
    overrides?.sourceWalletId === undefined ? randomUUID() : overrides?.sourceWalletId
  const destinationWalletId =
    overrides?.destinationWalletId === undefined ? randomUUID() : overrides?.destinationWalletId
  const referenceId = overrides?.referenceId ?? null
  const errorMessage = overrides?.errorMessage ?? null
  const createdAt = overrides?.createdAt ?? null
  const updatedAt = overrides?.updatedAt ?? null

  const typeProps = WalletTransactionType.create(type).value as WalletTransactionType
  const statusProps = WalletTransactionStatus.create(status).value as WalletTransactionStatus
  const amountProps = Currency.create(amount).value as Currency
  const idProps = Uuid.create(id).value as Uuid
  const sourceWalletIdProps = sourceWalletId ? (Uuid.create(sourceWalletId).value as Uuid) : null
  const destinationWalletIdProps = destinationWalletId
    ? (Uuid.create(destinationWalletId).value as Uuid)
    : null
  const createdAtProps = createdAt ? (CreatedAt.create(createdAt).value as CreatedAt) : null
  const updatedAtProps = updatedAt ? (UpdatedAt.create(updatedAt).value as UpdatedAt) : null

  const walletTransaction = WalletTransaction.create({
    props: {
      type: typeProps,
      status: statusProps,
      amount: amountProps,
      sourceWalletId: sourceWalletIdProps,
      destinationWalletId: destinationWalletIdProps,
      referenceId: referenceId ? (Uuid.create(referenceId).value as Uuid) : null,
      errorMessage: errorMessage ? (Description.create(errorMessage).value as Description) : null,
    },
    id: idProps,
    createdAt: createdAtProps,
    updatedAt: updatedAtProps,
  })

  return walletTransaction
}
