import { AggregateRoot, EntityConstructor } from '@backend/shared/entity'
import { Currency } from '@backend/shared/value-objects'

export type WalletProps = {
  balance: Currency
}

export type WalletPresentation = {
  id: string
  balance: number
  createdAt: string
  updatedAt: string
}

export class Wallet extends AggregateRoot<WalletProps> {
  private constructor({ props, id, createdAt, updatedAt }: EntityConstructor<WalletProps>) {
    super({ props, id, createdAt, updatedAt })
  }

  get balance() {
    return this.props.balance.value
  }

  updateBalance(newBalance: Currency) {
    this.props.balance = newBalance
    this.updated()
  }

  toPresentation(): WalletPresentation {
    return {
      id: this.id.value,
      balance: this.balance,
      createdAt: this.createdAt.value.toISOString(),
      updatedAt: this.updatedAt.value.toISOString(),
    }
  }

  public static create({
    props,
    id,
    createdAt,
    updatedAt,
  }: EntityConstructor<WalletProps>): Wallet {
    const wallet = new Wallet({
      props: {
        balance: props.balance,
      },
      id,
      createdAt,
      updatedAt,
    })

    return wallet
  }
}
