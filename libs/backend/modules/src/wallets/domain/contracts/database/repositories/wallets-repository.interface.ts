import { Uuid } from '@backend/shared/value-objects'

import { Wallet } from '../../../entities'

export interface WalletsRepositoryInterface {
  save(wallet: Wallet): Promise<void>
  findById(id: Uuid): Promise<Wallet | null>
  findMany(): Promise<Wallet[]>
}
