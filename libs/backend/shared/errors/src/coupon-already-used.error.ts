import { AppError } from './app-error'

export class CouponAlreadyUsedError extends AppError {
  constructor() {
    super({
      name: 'CouponAlreadyUsedError',
      message: 'Cupom já utilizado.',
    })
  }
}
