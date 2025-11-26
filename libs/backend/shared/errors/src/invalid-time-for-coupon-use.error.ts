import { AppError } from './app-error'

export class InvalidTimeForCouponUseError extends AppError {
  constructor() {
    super({
      name: 'InvalidTimeForCouponUseError',
      message: 'Uso de cupom não permitido neste dia/horário para este estabelecimento.',
    })
  }
}
