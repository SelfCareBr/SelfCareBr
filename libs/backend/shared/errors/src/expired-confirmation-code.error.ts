import { AppError } from './app-error'

export class ExpiredConfirmationCodeError extends AppError {
  constructor() {
    super({
      name: 'ExpiredConfirmationCodeError',
      message: 'Código de confirmação expirado',
    })
  }
}
