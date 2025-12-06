import { PrismaClientManager, TransactionScope } from '@backend/shared/database'
import { Uuid } from '@backend/shared/value-objects'

import { WalletTransactionsRepositoryInterface } from '../../../../domain/contracts/database/repositories'
import { WalletTransaction } from '../../../../domain/entities'
import { WalletTransactionMapper } from '../mappers'

export class PrismaWalletTransactionsRepository implements WalletTransactionsRepositoryInterface {
  constructor(
    private readonly clientManager: PrismaClientManager,
    private readonly transactionScope: TransactionScope
  ) {}

  async save(transaction: WalletTransaction): Promise<void> {
    const model = WalletTransactionMapper.toModel(transaction)

    await this.transactionScope.run(async () => {
      const prisma = this.clientManager.getClient()

      await prisma.walletTransactionModel.upsert({
        create: model,
        update: model,
        where: { id: model.id },
      })
    })
  }

  async findById(id: Uuid): Promise<WalletTransaction | null> {
    const prisma = this.clientManager.getClient()

    const transaction = await prisma.walletTransactionModel.findFirst({
      where: { id: id.value },
    })

    return transaction ? WalletTransactionMapper.toDomain(transaction) : null
  }

  async findManyByWallet(walletId: Uuid): Promise<WalletTransaction[]> {
    const prisma = this.clientManager.getClient()

    const transactions = await prisma.walletTransactionModel.findMany({
      where: {
        OR: [{ sourceWalletId: walletId.value }, { destinationWalletId: walletId.value }],
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return transactions.map((transaction) => WalletTransactionMapper.toDomain(transaction))
  }
}
