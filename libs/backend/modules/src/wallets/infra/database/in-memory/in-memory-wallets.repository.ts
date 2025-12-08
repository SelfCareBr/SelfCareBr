import { Uuid } from '@backend/shared/value-objects'

import { WalletsRepositoryInterface } from '../../../domain/contracts'
import { Wallet } from '../../../domain/entities'

export class InMemoryWalletsRepository implements WalletsRepositoryInterface {
  private items: Wallet[] = []

  constructor(items: Wallet[] = []) {
    this.items = items
  }

  async save(wallet: Wallet): Promise<void> {
    const walletIndex = this.items.findIndex((item) => item.id.value === wallet.id.value)

    if (walletIndex === -1) this.items.push(wallet)
    else this.items[walletIndex] = wallet
  }

  async findById(id: Uuid): Promise<Wallet | null> {
    const wallet = this.items.find((item) => item.id.value === id.value)

    return wallet ?? null
  }

  async findMany(): Promise<Wallet[]> {
    return this.items
  }
}
