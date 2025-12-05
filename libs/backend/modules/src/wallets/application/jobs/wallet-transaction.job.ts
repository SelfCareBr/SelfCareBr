import { Job, JobQueue } from '@backend/shared/contracts'
import { TransactionScope } from '@backend/shared/database'
import {
  InsufficientWalletBalanceError,
  ListOfEntities,
  NotFoundError,
} from '@backend/shared/errors'
import { Currency, Uuid, WalletTransactionTypeTypes } from '@backend/shared/value-objects'

import {
  WalletTransactionsRepositoryInterface,
  WalletsRepositoryInterface,
} from '../../domain/contracts'
import { Wallet, WalletTransaction } from '../../domain/entities'

export type WalletTransactionJobInput = {
  walletTransactionsRepository: WalletTransactionsRepositoryInterface
  walletsRepository: WalletsRepositoryInterface
  transactionScope: TransactionScope
}

export class WalletTransactionJob extends Job {
  private walletTransactionsRepository: WalletTransactionsRepositoryInterface
  private walletsRepository: WalletsRepositoryInterface
  private transactionScope: TransactionScope

  private constructor(input: WalletTransactionJobInput) {
    super(JobQueue.WalletTransaction)
    this.walletTransactionsRepository = input.walletTransactionsRepository
    this.walletsRepository = input.walletsRepository
    this.transactionScope = input.transactionScope
  }

  static create(input: WalletTransactionJobInput) {
    return new WalletTransactionJob(input)
  }

  async handle({ data }: any): Promise<void> {
    const transactionId = Uuid.create(data.transactionId).value as Uuid
    const transaction = await this.walletTransactionsRepository.findById(transactionId)
    if (!transaction) return
    if (transaction.status === 'completed') return

    try {
      await this.transactionScope.run(async () => {
        switch (transaction.type) {
          case WalletTransactionTypeTypes.DEPOSIT:
            await this.handleDeposit(transaction)
            break
          case WalletTransactionTypeTypes.WITHDRAW:
            await this.handleWithdraw(transaction)
            break
          case WalletTransactionTypeTypes.TRANSFER:
            await this.handleTransfer(transaction)
            break
        }

        transaction.markCompleted()
        await this.walletTransactionsRepository.save(transaction)
      })
    } catch (error: any) {
      transaction.markFailed(error?.message ?? 'unknown error')
      await this.walletTransactionsRepository.save(transaction)
      throw error
    }
  }

  private async handleDeposit(transaction: WalletTransaction) {
    if (!transaction.destinationWalletId) throw new NotFoundError(ListOfEntities.WALLET)

    const destinationWallet = await this.findWalletOrFail(transaction.destinationWalletId)
    destinationWallet.updateBalance(this.buildNewBalance(destinationWallet, transaction.amount))

    await this.walletsRepository.save(destinationWallet)
  }

  private async handleWithdraw(transaction: WalletTransaction) {
    if (!transaction.sourceWalletId) throw new NotFoundError(ListOfEntities.WALLET)

    const sourceWallet = await this.findWalletOrFail(transaction.sourceWalletId)
    if (sourceWallet.balance < transaction.amount) throw new InsufficientWalletBalanceError()

    sourceWallet.updateBalance(this.buildNewBalance(sourceWallet, -transaction.amount))
    await this.walletsRepository.save(sourceWallet)
  }

  private async handleTransfer(transaction: WalletTransaction) {
    if (!transaction.sourceWalletId || !transaction.destinationWalletId) {
      throw new NotFoundError(ListOfEntities.WALLET)
    }

    const sourceWallet = await this.findWalletOrFail(transaction.sourceWalletId)
    const destinationWallet = await this.findWalletOrFail(transaction.destinationWalletId)

    if (sourceWallet.balance < transaction.amount) throw new InsufficientWalletBalanceError()

    sourceWallet.updateBalance(this.buildNewBalance(sourceWallet, -transaction.amount))
    destinationWallet.updateBalance(this.buildNewBalance(destinationWallet, transaction.amount))

    await this.walletsRepository.save(sourceWallet)
    await this.walletsRepository.save(destinationWallet)
  }

  private async findWalletOrFail(walletId: string) {
    const uuid = Uuid.create(walletId).value as Uuid
    const wallet = await this.walletsRepository.findById(uuid)
    if (!wallet) throw new NotFoundError(ListOfEntities.WALLET)
    return wallet
  }

  private buildNewBalance(wallet: Wallet, delta: number) {
    return Currency.create(wallet.balance + delta).value as Currency
  }
}
