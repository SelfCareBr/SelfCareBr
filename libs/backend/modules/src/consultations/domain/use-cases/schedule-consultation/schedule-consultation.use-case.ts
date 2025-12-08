import { appConfig } from '@backend/shared/config'
import { Either, JobQueue, QueueProviderInterface, left, right } from '@backend/shared/contracts'
import {
  ConsultationAlreadyBookedError,
  ConsultationSlotUnavailableError,
  ListOfEntities,
  NotFoundError,
} from '@backend/shared/errors'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  ConsultationStatus,
  ConsultationStatusTypes,
  Currency,
  ScheduledAt,
  Time,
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
import { Consultation } from '../../entities'

type Input = {
  userId: Uuid
  psychologistId: Uuid
  date: Date
  timeSlot: Time
  timezoneOffsetMinutes?: number
}

export namespace ScheduleConsultationUseCaseOutput {
  export type Error =
    | NotFoundError
    | ConsultationSlotUnavailableError
    | ConsultationAlreadyBookedError
  export type ConsultationData = {
    id: string
    userId: string
    psychologistId: string
    scheduledAt: string
    status: ConsultationStatusTypes
  }
  export type Success = { consultation: ConsultationData }
}

export class ScheduleConsultationUseCase {
  constructor(
    private consultationsRepository: ConsultationsRepositoryInterface,
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private usersRepository: UsersRepositoryInterface,
    private walletTransactionsRepository: WalletTransactionsRepositoryInterface,
    private walletsRepository: WalletsRepositoryInterface,
    private queueProvider: QueueProviderInterface
  ) {
    this.selfCareWalletId = Uuid.create(appConfig.wallet.selfCareWalletId).value as Uuid
  }

  private selfCareWalletId: Uuid

  async execute(
    input: Input
  ): Promise<
    Either<ScheduleConsultationUseCaseOutput.Error, ScheduleConsultationUseCaseOutput.Success>
  > {
    const user = await this.usersRepository.findFirst({
      filter: { id: input.userId },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!user) return left(new NotFoundError(ListOfEntities.USER))

    const psychologist = await this.psychologistsRepository.findFirst({
      filter: { id: input.psychologistId },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!psychologist) return left(new NotFoundError(ListOfEntities.PSYCHOLOGIST))

    const scheduledAt = this.buildScheduledAt(
      input.date,
      input.timeSlot,
      input.timezoneOffsetMinutes ?? 0
    )
    const weekDay = this.getWeekDayString(scheduledAt, input.timezoneOffsetMinutes ?? 0)

    const availability = psychologist.props.availabilities.find(
      (availability) => availability.weekDay === weekDay
    )

    if (!availability || !availability.timeSlots.includes(input.timeSlot.value)) {
      return left(new ConsultationSlotUnavailableError())
    }

    const slotTaken = await this.consultationsRepository.findByPsychologistAndDate({
      psychologistId: input.psychologistId,
      scheduledAt,
    })
    if (slotTaken) return left(new ConsultationAlreadyBookedError())

    const userSlotTaken = await this.consultationsRepository.findByUserAndDate({
      userId: input.userId,
      scheduledAt,
    })
    if (userSlotTaken) return left(new ConsultationAlreadyBookedError())

    const consultation = Consultation.create({
      props: {
        userId: input.userId,
        psychologistId: input.psychologistId,
        scheduledAt: ScheduledAt.create(scheduledAt).value as ScheduledAt,
        status: ConsultationStatus.create(ConsultationStatusTypes.AWAITING_PAYMENT)
          .value as ConsultationStatus,
        deletedAt: null,
      },
      id: null,
      createdAt: null,
      updatedAt: null,
    })

    await this.consultationsRepository.save(consultation)

    await this.ensureSelfCareWalletExists()
    const userWallet = await this.walletsRepository.findById(user.props.walletId)
    if (!userWallet) return left(new NotFoundError(ListOfEntities.WALLET))

    const consultationPrice = Currency.create(psychologist.pricePerSession).value as Currency
    const availableBalance = userWallet.balance
    const transferAmount = Math.min(availableBalance, consultationPrice.value)
    const remainingAmount = consultationPrice.value - transferAmount

    const transactions: WalletTransaction[] = []

    if (transferAmount > 0) {
      const transferCurrency = Currency.create(transferAmount).value as Currency
      const transfer = WalletTransaction.create({
        props: {
          type: WalletTransactionType.create(WalletTransactionTypeTypes.TRANSFER)
            .value as WalletTransactionType,
          status: WalletTransactionStatus.create(WalletTransactionStatusTypes.PENDING)
            .value as WalletTransactionStatus,
          amount: transferCurrency,
          sourceWalletId: user.props.walletId,
          destinationWalletId: this.selfCareWalletId,
          referenceId: consultation.id,
          errorMessage: null,
        },
        id: null,
        createdAt: null,
        updatedAt: null,
      })
      transactions.push(transfer)
    }

    if (remainingAmount > 0) {
      const depositCurrency = Currency.create(remainingAmount).value as Currency
      const deposit = WalletTransaction.create({
        props: {
          type: WalletTransactionType.create(WalletTransactionTypeTypes.DEPOSIT)
            .value as WalletTransactionType,
          status: WalletTransactionStatus.create(WalletTransactionStatusTypes.PENDING)
            .value as WalletTransactionStatus,
          amount: depositCurrency,
          sourceWalletId: null,
          destinationWalletId: this.selfCareWalletId,
          referenceId: consultation.id,
          errorMessage: null,
        },
        id: null,
        createdAt: null,
        updatedAt: null,
      })
      transactions.push(deposit)
    }

    for (const transaction of transactions) {
      await this.walletTransactionsRepository.save(transaction)
      await this.queueProvider.addJob({
        queue: JobQueue.WalletTransaction,
        data: {
          transactionId: transaction.id.value,
        },
        priority: 1,
      })
    }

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

  private buildScheduledAt(date: Date, timeSlot: Time, timezoneOffsetMinutes: number): Date {
    const hours = Number(timeSlot.value.split(':')[0])
    const minutes = Number(timeSlot.value.split(':')[1])

    const scheduledAtUtc = Date.UTC(
      date.getUTCFullYear(),
      date.getUTCMonth(),
      date.getUTCDate(),
      hours,
      minutes,
      0,
      0
    )

    const scheduledAtWithOffset = scheduledAtUtc + timezoneOffsetMinutes * 60 * 1000

    return new Date(scheduledAtWithOffset)
  }

  private getWeekDayString(date: Date, timezoneOffsetMinutes: number) {
    const weekDays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']

    const adjustedDate = new Date(date.getTime() - timezoneOffsetMinutes * 60 * 1000)

    return weekDays[adjustedDate.getUTCDay()]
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
