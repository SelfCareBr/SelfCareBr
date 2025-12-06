import { appConfig } from '@backend/shared/config'
import { Job, JobQueue } from '@backend/shared/contracts'
import { TransactionScope } from '@backend/shared/database'
import {
  InsufficientWalletBalanceError,
  ListOfEntities,
  NotFoundError,
} from '@backend/shared/errors'
import { PaymentsProviderInterface } from '@backend/shared/providers'
import {
  ConsultationStatus,
  ConsultationStatusTypes,
  Currency,
  Uuid,
  WalletTransactionTypeTypes,
} from '@backend/shared/value-objects'

import { ConsultationsRepositoryInterface } from '../../../consultations/domain/contracts/database/repositories'
import {
  WalletTransactionsRepositoryInterface,
  WalletsRepositoryInterface,
} from '../../domain/contracts'
import { Wallet, WalletTransaction } from '../../domain/entities'

export type WalletTransactionJobInput = {
  walletTransactionsRepository: WalletTransactionsRepositoryInterface
  walletsRepository: WalletsRepositoryInterface
  transactionScope: TransactionScope
  consultationsRepository: ConsultationsRepositoryInterface
  paymentsProvider: PaymentsProviderInterface
}

export class WalletTransactionJob extends Job {
  private walletTransactionsRepository: WalletTransactionsRepositoryInterface
  private walletsRepository: WalletsRepositoryInterface
  private transactionScope: TransactionScope
  private consultationsRepository: ConsultationsRepositoryInterface
  private paymentsProvider: PaymentsProviderInterface
  private selfCareWalletId = appConfig.wallet.selfCareWalletId
  private selfCareFeePercent =
    Number.isFinite(appConfig.wallet.selfCareFeePercent) && appConfig.wallet.selfCareFeePercent
      ? appConfig.wallet.selfCareFeePercent
      : 0.01

  private constructor(input: WalletTransactionJobInput) {
    super(JobQueue.WalletTransaction)
    this.walletTransactionsRepository = input.walletTransactionsRepository
    this.walletsRepository = input.walletsRepository
    this.transactionScope = input.transactionScope
    this.consultationsRepository = input.consultationsRepository
    this.paymentsProvider = input.paymentsProvider
  }

  static create(input: WalletTransactionJobInput) {
    return new WalletTransactionJob(input)
  }

  async handle({ data }: any): Promise<void> {
    const transactionId = Uuid.create(data.transactionId).value as Uuid
    const transaction = await this.walletTransactionsRepository.findById(transactionId)
    if (!transaction) return
    if (transaction.status === 'completed') {
      await this.markConsultationAsScheduled(transaction)
      return
    }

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

    // Simula cobrança real (Pix/cartão) antes de creditar na carteira
    await this.paymentsProvider.createPaymentIntent({
      amountCents: transaction.amount,
      currency: 'BRL',
      description: 'Depósito de consulta',
      metadata: { transactionId: transaction.id.value },
    })

    const destinationWallet = await this.findWalletOrFail(transaction.destinationWalletId)
    destinationWallet.updateBalance(this.buildNewBalance(destinationWallet, transaction.amount))

    await this.walletsRepository.save(destinationWallet)
    await this.markConsultationAsScheduled(transaction)
  }

  private async handleWithdraw(transaction: WalletTransaction) {
    if (!transaction.sourceWalletId) throw new NotFoundError(ListOfEntities.WALLET)

    const sourceWallet = await this.findWalletOrFail(transaction.sourceWalletId)
    if (sourceWallet.balance < transaction.amount) throw new InsufficientWalletBalanceError()

    const feeAmount = Math.floor(transaction.amount * this.selfCareFeePercent)
    const payoutAmount = transaction.amount - feeAmount
    if (payoutAmount <= 0) throw new InsufficientWalletBalanceError()

    await this.paymentsProvider.createPayout({
      amountCents: payoutAmount,
      destination: { type: 'pix', value: 'pix-destination' },
      metadata: { transactionId: transaction.id.value },
    })

    sourceWallet.updateBalance(this.buildNewBalance(sourceWallet, -transaction.amount))
    await this.walletsRepository.save(sourceWallet)

    if (feeAmount > 0) {
      const selfCareWallet = await this.ensureSelfCareWalletExists()
      selfCareWallet.updateBalance(this.buildNewBalance(selfCareWallet, feeAmount))
      await this.walletsRepository.save(selfCareWallet)
    }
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
    await this.markConsultationAsScheduled(transaction)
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

  private async markConsultationAsScheduled(transaction: WalletTransaction) {
    if (!transaction.referenceId) return

    const consultationId = Uuid.create(transaction.referenceId).value as Uuid
    const consultation = await this.consultationsRepository.findById(consultationId)
    if (!consultation) return

    consultation.updateStatus(
      ConsultationStatus.create(ConsultationStatusTypes.SCHEDULED).value as ConsultationStatus
    )
    await this.consultationsRepository.save(consultation)
  }

  private async ensureSelfCareWalletExists() {
    const wallet = await this.walletsRepository.findById(
      Uuid.create(this.selfCareWalletId).value as Uuid
    )
    if (wallet) return wallet

    const newWallet = Wallet.create({
      props: { balance: Currency.create(0).value as Currency },
      id: Uuid.create(this.selfCareWalletId).value as Uuid,
      createdAt: null,
      updatedAt: null,
    })

    await this.walletsRepository.save(newWallet)
    return newWallet
  }
}
