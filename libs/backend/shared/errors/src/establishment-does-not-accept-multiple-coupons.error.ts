import { AppError } from './app-error'

export class EstablishmentDoesNotAcceptMultipleCouponsError extends AppError {
  constructor() {
    super({
      name: 'EstablishmentDoesNotAcceptMultipleCouponsError',
      message: 'Estabelecimento não permite utilização de múltiplos cupons.',
    })
  }
}
