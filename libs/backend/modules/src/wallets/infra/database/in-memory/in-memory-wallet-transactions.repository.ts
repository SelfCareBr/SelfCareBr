import { Uuid } from '@backend/shared/value-objects'

import { WalletTransactionsRepositoryInterface } from '../../../domain/contracts/database/repositories'
import { WalletTransaction } from '../../../domain/entities'

export class InMemoryWalletTransactionsRepository implements WalletTransactionsRepositoryInterface {
  public items: WalletTransaction[] = []

  async save(transaction: WalletTransaction): Promise<void> {
    const index = this.items.findIndex((item) => item.id.value === transaction.id.value)

    if (index === -1) this.items.push(transaction)
    else this.items[index] = transaction
  }

  async findById(id: Uuid): Promise<WalletTransaction | null> {
    const transaction = this.items.find((item) => item.id.value === id.value)

    return transaction ?? null
  }

  async findManyByWallet(walletId: Uuid): Promise<WalletTransaction[]> {
    return this.items.filter(
      (item) =>
        item.sourceWalletId === walletId.value || item.destinationWalletId === walletId.value
    )
  }
}
