import { Either, left, right } from '@backend/shared/contracts'
import { ListOfEntities, NotFoundError } from '@backend/shared/errors'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Uuid,
  WalletTransactionTypeTypes,
} from '@backend/shared/value-objects'

import { ConsultationsRepositoryInterface } from '../../../../consultations/domain/contracts/database/repositories'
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
}

export namespace GetWalletUseCaseOutput {
  export type Error = NotFoundError
  export type Success = {
    wallet: {
      id: string
      balance: number
      transactions: Array<{
        id: string
        type: WalletTransactionTypeTypes
        status: string
        amount: number
        referenceId: string | null
        direction: 'in' | 'out'
        createdAt: string
      }>
    }
  }
}

export class GetWalletUseCase {
  constructor(
    private usersRepository: UsersRepositoryInterface,
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private walletsRepository: WalletsRepositoryInterface,
    private walletTransactionsRepository: WalletTransactionsRepositoryInterface,
    private consultationsRepository: ConsultationsRepositoryInterface
  ) {}

  async execute(
    input: Input
  ): Promise<Either<GetWalletUseCaseOutput.Error, GetWalletUseCaseOutput.Success>> {
    const actorWalletId = await this.resolveActorWalletId(input.actorId, input.actorType)
    if (!actorWalletId) return left(new NotFoundError(ListOfEntities.USER))

    const wallet = await this.walletsRepository.findById(actorWalletId)
    if (!wallet) return left(new NotFoundError(ListOfEntities.WALLET))

    const transactions = await this.walletTransactionsRepository.findManyByWallet(actorWalletId)

    const presentation = {
      wallet: {
        id: wallet.id.value,
        balance: wallet.balance,
        transactions: transactions.map((transaction) =>
          this.toPresentation(transaction, wallet.id.value)
        ),
      },
    }

    return right(presentation)
  }

  private async resolveActorWalletId(actorId: Uuid, actorType: ActorType) {
    if (actorType === 'user') {
      const user = await this.usersRepository.findFirst({
        filter: { id: actorId },
        activatedStatusFilter: ActivatedStatusFilter.create(
          ActivatedStatusFilterTypes.ONLY_ACTIVATED
        ).value as ActivatedStatusFilter,
      })
      if (!user) return null
      return user.props.walletId
    }

    const psychologist = await this.psychologistsRepository.findFirst({
      filter: { id: actorId },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!psychologist) return null
    return psychologist.props.walletId
  }

  private toPresentation(transaction: WalletTransaction, walletId: string) {
    const direction: 'in' | 'out' = transaction.destinationWalletId === walletId ? 'in' : 'out'

    return {
      id: transaction.id.value,
      type: transaction.type,
      status: transaction.status,
      amount: transaction.amount,
      referenceId: transaction.referenceId,
      direction,
      createdAt: transaction.createdAt.value.toISOString(),
    }
  }
}
