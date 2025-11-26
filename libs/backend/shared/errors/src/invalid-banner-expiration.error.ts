import { AppError } from '.'

export class InvalidBannerExpirationError extends AppError {
  constructor() {
    super({
      name: 'InvalidBannerExpirationError',
      message: 'Data de expiração do banner inválida.',
    })
  }
}
