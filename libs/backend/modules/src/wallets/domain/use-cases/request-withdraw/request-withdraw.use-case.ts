import { Either, JobQueue, QueueProviderInterface, left, right } from '@backend/shared/contracts'
import {
  InsufficientWalletBalanceError,
  ListOfEntities,
  NotFoundError,
} from '@backend/shared/errors'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Currency,
  Uuid,
  WalletTransactionStatus,
  WalletTransactionStatusTypes,
  WalletTransactionType,
  WalletTransactionTypeTypes,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import { PsychologistsRepositoryInterface } from '../../../../psychologists/domain/contracts/database/repositories'
import { UsersRepositoryInterface } from '../../../../users/domain/contracts/database/repositories'
import {
  WalletTransactionsRepositoryInterface,
  WalletsRepositoryInterface,
} from '../../contracts/database/repositories'
import { WalletTransaction } from '../../entities'

type ActorType = 'user' | 'psychologist'

type Input = {
  actorId: Uuid
  actorType: ActorType
  amount: number
}

export namespace RequestWithdrawUseCaseOutput {
  export type Error = NotFoundError | ValueObjectValueInvalidError | InsufficientWalletBalanceError
  export type Success = {
    transactionId: string
  }
}

export class RequestWithdrawUseCase {
  constructor(
    private usersRepository: UsersRepositoryInterface,
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private walletsRepository: WalletsRepositoryInterface,
    private walletTransactionsRepository: WalletTransactionsRepositoryInterface,
    private queueProvider: QueueProviderInterface
  ) {}

  async execute(
    input: Input
  ): Promise<Either<RequestWithdrawUseCaseOutput.Error, RequestWithdrawUseCaseOutput.Success>> {
    const amountOrError = Currency.create(input.amount)
    if (amountOrError.isLeft()) return left(amountOrError.value)
    const amount = amountOrError.value
    if (amount.value <= 0) return left(new ValueObjectValueInvalidError(amount.value, 'Currency'))

    const walletId = await this.resolveWalletId(input.actorId, input.actorType)
    if (!walletId) return left(new NotFoundError(this.mapEntity(input.actorType)))

    const wallet = await this.walletsRepository.findById(walletId)
    if (!wallet) return left(new NotFoundError(ListOfEntities.WALLET))

    // Block request when wallet balance is insufficient
    if (wallet.balance < amount.value) {
      return left(new InsufficientWalletBalanceError())
    }

    const transaction = WalletTransaction.create({
      props: {
        type: WalletTransactionType.create(WalletTransactionTypeTypes.WITHDRAW)
          .value as WalletTransactionType,
        status: WalletTransactionStatus.create(WalletTransactionStatusTypes.PENDING)
          .value as WalletTransactionStatus,
        amount,
        sourceWalletId: wallet.id,
        destinationWalletId: null,
        referenceId: null,
        errorMessage: null,
      },
      id: null,
      createdAt: null,
      updatedAt: null,
    })

    await this.walletTransactionsRepository.save(transaction)
    await this.queueProvider.addJob({
      queue: JobQueue.WalletTransaction,
      data: { transactionId: transaction.id.value },
      priority: 1,
    })

    return right({ transactionId: transaction.id.value })
  }

  private async resolveWalletId(actorId: Uuid, actorType: ActorType): Promise<Uuid | null> {
    if (actorType === 'user') {
      const user = await this.usersRepository.findFirst({
        filter: { id: actorId },
        activatedStatusFilter: ActivatedStatusFilter.create(
          ActivatedStatusFilterTypes.ONLY_ACTIVATED
        ).value as ActivatedStatusFilter,
      })
      return user?.props.walletId ?? null
    }

    const psychologist = await this.psychologistsRepository.findFirst({
      filter: { id: actorId },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    return psychologist?.props.walletId ?? null
  }

  private mapEntity(actorType: ActorType) {
    return actorType === 'user' ? ListOfEntities.USER : ListOfEntities.PSYCHOLOGIST
  }
}
