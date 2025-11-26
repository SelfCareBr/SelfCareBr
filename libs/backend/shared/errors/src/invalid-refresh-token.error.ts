import { AppError } from './app-error'

export class InvalidRefreshTokenError extends AppError {
  constructor() {
    super({
      name: 'InvalidRefreshTokenError',
      message: 'Refresh token inválido',
    })
  }
}
