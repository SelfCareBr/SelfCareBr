import { AppError } from './app-error'

export class InvalidUpdateTokenError extends AppError {
  constructor() {
    super({
      name: 'InvalidUpdateTokenError',
      message: 'Token de atualização inválido',
    })
  }
}
