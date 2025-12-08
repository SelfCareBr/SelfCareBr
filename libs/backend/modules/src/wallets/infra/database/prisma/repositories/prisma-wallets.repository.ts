import { PrismaClientManager, TransactionScope } from '@backend/shared/database'
import { Uuid } from '@backend/shared/value-objects'

import { Wallet, WalletsRepositoryInterface } from '../../../../domain'
import { WalletMapper } from '../mappers'

export class PrismaWalletsRepository implements WalletsRepositoryInterface {
  constructor(
    private readonly clientManager: PrismaClientManager,
    private readonly transactionScope: TransactionScope
  ) {}

  async save(wallet: Wallet): Promise<void> {
    const model = WalletMapper.toModel(wallet)

    await this.transactionScope.run(async () => {
      const prisma = this.clientManager.getClient()

      await prisma.walletModel.upsert({
        create: model,
        update: model,
        where: { id: model.id },
      })
    })
  }

  async findById(id: Uuid): Promise<Wallet | null> {
    const prisma = this.clientManager.getClient()

    const wallet = await prisma.walletModel.findFirst({
      where: { id: id.value },
    })

    return wallet ? WalletMapper.toDomain(wallet) : null
  }

  async findMany(): Promise<Wallet[]> {
    const prisma = this.clientManager.getClient()

    const wallets = await prisma.walletModel.findMany()

    return wallets.map((wallet) => WalletMapper.toDomain(wallet))
  }
}
