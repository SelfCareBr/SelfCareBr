import { AggregateRoot, EntityConstructor } from '@backend/shared/entity'
import {
  Currency,
  Description,
  Uuid,
  WalletTransactionStatus,
  WalletTransactionStatusTypes,
  WalletTransactionType,
  WalletTransactionTypeTypes,
} from '@backend/shared/value-objects'

export type WalletTransactionProps = {
  type: WalletTransactionType
  status: WalletTransactionStatus
  amount: Currency
  sourceWalletId: Uuid | null
  destinationWalletId: Uuid | null
  referenceId: Uuid | null
  errorMessage: Description | null
}

export type WalletTransactionPresentation = {
  id: string
  type: WalletTransactionTypeTypes
  status: WalletTransactionStatusTypes
  amount: number
  sourceWalletId: string | null
  destinationWalletId: string | null
  referenceId: string | null
  errorMessage: string | null
  createdAt: string
  updatedAt: string
}

export class WalletTransaction extends AggregateRoot<WalletTransactionProps> {
  private constructor({
    props,
    id,
    createdAt,
    updatedAt,
  }: EntityConstructor<WalletTransactionProps>) {
    super({ props, id, createdAt, updatedAt })
  }

  get type() {
    return this.props.type.value as WalletTransactionTypeTypes
  }

  get status() {
    return this.props.status.value as WalletTransactionStatusTypes
  }

  get amount() {
    return this.props.amount.value
  }

  get sourceWalletId() {
    return this.props.sourceWalletId?.value ?? null
  }

  get destinationWalletId() {
    return this.props.destinationWalletId?.value ?? null
  }

  get referenceId() {
    return this.props.referenceId?.value ?? null
  }

  get errorMessage() {
    return this.props.errorMessage?.value ?? null
  }

  markCompleted() {
    this.props.status = WalletTransactionStatus.create(WalletTransactionStatusTypes.COMPLETED)
      .value as WalletTransactionStatus
    this.updated()
  }

  markFailed(reason: string) {
    this.props.status = WalletTransactionStatus.create(WalletTransactionStatusTypes.FAILED)
      .value as WalletTransactionStatus
    this.props.errorMessage = Description.create(reason).value as Description
    this.updated()
  }

  toPresentation(): WalletTransactionPresentation {
    return {
      id: this.id.value,
      type: this.type,
      status: this.status,
      amount: this.amount,
      sourceWalletId: this.sourceWalletId,
      destinationWalletId: this.destinationWalletId,
      referenceId: this.referenceId,
      errorMessage: this.errorMessage,
      createdAt: this.createdAt.value.toISOString(),
      updatedAt: this.updatedAt.value.toISOString(),
    }
  }

  public static create({
    props,
    id,
    createdAt,
    updatedAt,
  }: EntityConstructor<WalletTransactionProps>): WalletTransaction {
    const transaction = new WalletTransaction({
      props: {
        type: props.type,
        status: props.status,
        amount: props.amount,
        sourceWalletId: props.sourceWalletId,
        destinationWalletId: props.destinationWalletId,
        referenceId: props.referenceId,
        errorMessage: props.errorMessage,
      },
      id,
      createdAt,
      updatedAt,
    })

    return transaction
  }
}
