import { AppError } from './app-error'

export class InsufficientWalletBalanceError extends AppError {
  constructor() {
    super({
      name: 'InsufficientWalletBalanceError',
      message: 'Wallet does not have enough balance to complete this transaction.',
    })
  }
}
