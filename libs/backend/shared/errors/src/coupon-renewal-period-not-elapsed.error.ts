import { AppError } from './app-error'

export class CouponRenewalPeriodNotElapsedError extends AppError {
  constructor() {
    super({
      name: 'CouponRenewalPeriodNotElapsedError',
      message: 'Este cupom ainda está no período de renovação.',
    })
  }
}
