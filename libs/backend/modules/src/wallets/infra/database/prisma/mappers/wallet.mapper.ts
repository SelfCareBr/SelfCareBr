import { CreatedAt, Currency, UpdatedAt, Uuid } from '@backend/shared/value-objects'
import { WalletModel } from '@prisma/client'

import { Wallet } from '../../../../domain/entities'

export type WalletWithRelationsModel = WalletModel

export class WalletMapper {
  static toModel(entity: Wallet): WalletWithRelationsModel {
    return {
      id: entity.id.value,
      balance: entity.balance,
      createdAt: entity.createdAt.value,
      updatedAt: entity.updatedAt.value,
    }
  }

  static toDomain(model: WalletWithRelationsModel): Wallet {
    const idProps = Uuid.create(model.id).value as Uuid
    const balanceProps = Currency.create(model.balance).value as Currency
    const createdAtProps = CreatedAt.create(model.createdAt).value as CreatedAt
    const updatedAtProps = UpdatedAt.create(model.updatedAt).value as UpdatedAt

    return Wallet.create({
      props: {
        balance: balanceProps,
      },
      id: idProps,
      createdAt: createdAtProps,
      updatedAt: updatedAtProps,
    })
  }
}
