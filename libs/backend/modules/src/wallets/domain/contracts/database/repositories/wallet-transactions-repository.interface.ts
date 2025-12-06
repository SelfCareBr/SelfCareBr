import { Uuid } from '@backend/shared/value-objects'

import { WalletTransaction } from '../../../entities'

export interface WalletTransactionsRepositoryInterface {
  save(transaction: WalletTransaction): Promise<void>
  findById(id: Uuid): Promise<WalletTransaction | null>
  findManyByWallet(walletId: Uuid): Promise<WalletTransaction[]>
}
