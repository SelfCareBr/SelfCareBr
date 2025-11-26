import { AppError } from './app-error'

export class CouponUsageMinimumIntervalNotElapsedError extends AppError {
  constructor() {
    super({
      name: 'CouponUsageMinimumIntervalNotElapsedError',
      message: 'Aguarde 4 horas para usar outro cupom neste estabelecimento.',
    })
  }
}
