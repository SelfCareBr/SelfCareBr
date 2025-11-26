import { AppError } from './app-error'

export class InvalidSignupTokenError extends AppError {
  constructor() {
    super({
      name: 'InvalidSignupTokenError',
      message: 'Token de cadastro inválido',
    })
  }
}
