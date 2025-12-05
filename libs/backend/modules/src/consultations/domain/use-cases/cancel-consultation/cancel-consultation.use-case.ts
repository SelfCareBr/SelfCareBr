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
  Currency,
  ConsultationStatus,
  ConsultationStatusTypes,
  DeletedAt,
  Uuid,
  WalletTransactionStatus,
  WalletTransactionStatusTypes,
  WalletTransactionType,
  WalletTransactionTypeTypes,
} from '@backend/shared/value-objects'

import { PsychologistsRepositoryInterface } from '../../../../psychologists/domain/contracts/database/repositories'
import { UsersRepositoryInterface } from '../../../../users/domain/contracts/database/repositories'
import {
  WalletTransactionsRepositoryInterface,
  WalletsRepositoryInterface,
} from '../../../../wallets/domain/contracts/database/repositories'
import { Wallet, WalletTransaction } from '../../../../wallets/domain/entities'
import { ConsultationsRepositoryInterface } from '../../contracts/database/repositories'

type Input = {
  actorId: Uuid
  consultationId: Uuid
}

export namespace CancelConsultationUseCaseOutput {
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
      canceledAt: string
    }
  }
}

export class CancelConsultationUseCase {
  private selfCareWalletId: Uuid

  constructor(
    private consultationsRepository: ConsultationsRepositoryInterface,
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private usersRepository: UsersRepositoryInterface,
    private walletsRepository: WalletsRepositoryInterface,
    private walletTransactionsRepository: WalletTransactionsRepositoryInterface,
    private queueProvider: QueueProviderInterface
  ) {
    this.selfCareWalletId = Uuid.create(appConfig.wallet.selfCareWalletId).value as Uuid
  }

  async execute(
    input: Input
  ): Promise<
    Either<CancelConsultationUseCaseOutput.Error, CancelConsultationUseCaseOutput.Success>
  > {
    const consultation = await this.consultationsRepository.findById(input.consultationId)
    if (!consultation) return left(new NotFoundError(ListOfEntities.CONSULTATION))

    const actorIdValue = input.actorId.value
    const isParticipant =
      consultation.userId === actorIdValue || consultation.psychologistId === actorIdValue

    if (!isParticipant) return left(new ConsultationActionNotAllowedError())

    if (consultation.status !== ConsultationStatusTypes.SCHEDULED)
      return left(new ConsultationStatusInvalidError())

    const user = await this.usersRepository.findFirst({
      filter: { id: Uuid.create(consultation.userId).value as Uuid },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!user) return left(new NotFoundError(ListOfEntities.USER))

    const psychologist = await this.psychologistsRepository.findFirst({
      filter: { id: Uuid.create(consultation.psychologistId).value as Uuid },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!psychologist) return left(new NotFoundError(ListOfEntities.PSYCHOLOGIST))

    consultation.updateStatus(
      ConsultationStatus.create(ConsultationStatusTypes.CANCELED).value as ConsultationStatus
    )
    consultation.cancel(DeletedAt.create(new Date()).value as DeletedAt)

    await this.consultationsRepository.save(consultation)
    await this.ensureSelfCareWalletExists()
    const userWallet = await this.walletsRepository.findById(user.props.walletId)
    if (!userWallet) return left(new NotFoundError(ListOfEntities.WALLET))

    const refundAmount = Currency.create(psychologist.pricePerSession).value as Currency
    const transfer = WalletTransaction.create({
      props: {
        type: WalletTransactionType.create(WalletTransactionTypeTypes.TRANSFER)
          .value as WalletTransactionType,
        status: WalletTransactionStatus.create(WalletTransactionStatusTypes.PENDING)
          .value as WalletTransactionStatus,
        amount: refundAmount,
        sourceWalletId: this.selfCareWalletId,
        destinationWalletId: user.props.walletId,
        referenceId: consultation.id,
        errorMessage: null,
      },
      id: null,
      createdAt: null,
      updatedAt: null,
    })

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
        canceledAt: (consultation.deletedAt as Date).toISOString(),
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
