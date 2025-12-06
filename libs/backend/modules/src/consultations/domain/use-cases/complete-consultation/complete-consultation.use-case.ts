import { appConfig } from '@backend/shared/config'
import { Either, JobQueue, QueueProviderInterface, left, right } from '@backend/shared/contracts'
import {
  ConsultationActionNotAllowedError,
  ConsultationStatusInvalidError,
  ListOfEntities,
  NotFoundError,
} from '@backend/shared/errors'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  ConsultationStatus,
  ConsultationStatusTypes,
  Currency,
  Uuid,
  WalletTransactionStatus,
  WalletTransactionStatusTypes,
  WalletTransactionType,
  WalletTransactionTypeTypes,
} from '@backend/shared/value-objects'

import { PsychologistsRepositoryInterface } from '../../../../psychologists/domain/contracts/database/repositories'
import {
  WalletTransactionsRepositoryInterface,
  WalletsRepositoryInterface,
} from '../../../../wallets/domain/contracts/database/repositories'
import { WalletTransaction, Wallet } from '../../../../wallets/domain/entities'
import { ConsultationsRepositoryInterface } from '../../contracts/database/repositories'

type Input = {
  actorId: Uuid
  consultationId: Uuid
}

export namespace CompleteConsultationUseCaseOutput {
  export type Error =
    | NotFoundError
    | ConsultationActionNotAllowedError
    | ConsultationStatusInvalidError
  export type Success = {
    consultation: {
      id: string
      userId: string
      psychologistId: string
      scheduledAt: string
      status: ConsultationStatusTypes
    }
  }
}

export class CompleteConsultationUseCase {
  private selfCareWalletId: Uuid
  private selfCareFeePercent: number

  constructor(
    private consultationsRepository: ConsultationsRepositoryInterface,
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private walletsRepository: WalletsRepositoryInterface,
    private walletTransactionsRepository: WalletTransactionsRepositoryInterface,
    private queueProvider: QueueProviderInterface
  ) {
    this.selfCareWalletId = Uuid.create(appConfig.wallet.selfCareWalletId).value as Uuid
    this.selfCareFeePercent = Number.isFinite(appConfig.wallet.selfCareFeePercent)
      ? appConfig.wallet.selfCareFeePercent
      : 0.01
  }

  async execute(
    input: Input
  ): Promise<
    Either<CompleteConsultationUseCaseOutput.Error, CompleteConsultationUseCaseOutput.Success>
  > {
    const consultation = await this.consultationsRepository.findById(input.consultationId)
    if (!consultation) return left(new NotFoundError(ListOfEntities.CONSULTATION))

    if (consultation.psychologistId !== input.actorId.value) {
      return left(new ConsultationActionNotAllowedError())
    }

    if (consultation.status !== ConsultationStatusTypes.SCHEDULED) {
      return left(new ConsultationStatusInvalidError())
    }

    const psychologist = await this.psychologistsRepository.findFirst({
      filter: { id: input.actorId },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!psychologist) return left(new NotFoundError(ListOfEntities.PSYCHOLOGIST))

    await this.ensureSelfCareWalletExists()
    const psychologistWallet = await this.walletsRepository.findById(psychologist.props.walletId)
    if (!psychologistWallet) return left(new NotFoundError(ListOfEntities.WALLET))

    const feeAmount = Math.floor(psychologist.pricePerSession * this.selfCareFeePercent)
    const transferAmountValue = psychologist.pricePerSession - feeAmount
    const transferAmount = Currency.create(transferAmountValue).value as Currency

    const transfer = WalletTransaction.create({
      props: {
        type: WalletTransactionType.create(WalletTransactionTypeTypes.TRANSFER)
          .value as WalletTransactionType,
        status: WalletTransactionStatus.create(WalletTransactionStatusTypes.PENDING)
          .value as WalletTransactionStatus,
        amount: transferAmount,
        sourceWalletId: this.selfCareWalletId,
        destinationWalletId: psychologist.props.walletId,
        referenceId: consultation.id,
        errorMessage: null,
      },
      id: null,
      createdAt: null,
      updatedAt: null,
    })

    consultation.updateStatus(
      ConsultationStatus.create(ConsultationStatusTypes.COMPLETED).value as ConsultationStatus
    )

    await this.consultationsRepository.save(consultation)
    await this.walletTransactionsRepository.save(transfer)
    await this.queueProvider.addJob({
      queue: JobQueue.WalletTransaction,
      data: { transactionId: transfer.id.value },
      priority: 1,
    })

    return right({
      consultation: {
        id: consultation.id.value,
        userId: consultation.userId,
        psychologistId: consultation.psychologistId,
        scheduledAt: consultation.scheduledAt.toISOString(),
        status: consultation.status,
      },
    })
  }

  private async ensureSelfCareWalletExists() {
    const wallet = await this.walletsRepository.findById(this.selfCareWalletId)
    if (wallet) return wallet

    const newWallet = Wallet.create({
      props: { balance: Currency.create(0).value as Currency },
      id: this.selfCareWalletId,
      createdAt: null,
      updatedAt: null,
    })

    await this.walletsRepository.save(newWallet)
    return newWallet
  }
}
