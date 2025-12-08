import {
  Currency,
  CreatedAt,
  Description,
  UpdatedAt,
  Uuid,
  WalletTransactionStatus,
  WalletTransactionType,
} from '@backend/shared/value-objects'
import { Prisma, WalletTransactionModel } from '@prisma/client'

import { WalletTransaction } from '../../../../domain/entities'

export class WalletTransactionMapper {
  static toModel(entity: WalletTransaction): Prisma.WalletTransactionModelUncheckedCreateInput {
    return {
      id: entity.id.value,
      type: entity.type,
      status: entity.status,
      amount: entity.amount,
      sourceWalletId: entity.sourceWalletId,
      destinationWalletId: entity.destinationWalletId,
      referenceId: entity.referenceId,
      errorMessage: entity.errorMessage,
      createdAt: entity.createdAt.value,
      updatedAt: entity.updatedAt.value,
    }
  }

  static toDomain(model: WalletTransactionModel): WalletTransaction {
    const type = WalletTransactionType.create(model.type).value as WalletTransactionType
    const status = WalletTransactionStatus.create(model.status).value as WalletTransactionStatus
    const amount = Currency.create(model.amount).value as Currency
    const sourceWalletId = model.sourceWalletId
      ? (Uuid.create(model.sourceWalletId).value as Uuid)
      : null
    const destinationWalletId = model.destinationWalletId
      ? (Uuid.create(model.destinationWalletId).value as Uuid)
      : null
    const referenceId = model.referenceId ? (Uuid.create(model.referenceId).value as Uuid) : null
    const errorMessage = model.errorMessage
      ? (Description.create(model.errorMessage).value as Description)
      : null
    const createdAt = CreatedAt.create(model.createdAt).value as CreatedAt
    const updatedAt = UpdatedAt.create(model.updatedAt).value as UpdatedAt
    const id = Uuid.create(model.id).value as Uuid

    return WalletTransaction.create({
      props: {
        type,
        status,
        amount,
        sourceWalletId,
        destinationWalletId,
        referenceId,
        errorMessage,
      },
      id,
      createdAt,
      updatedAt,
    })
  }
}
