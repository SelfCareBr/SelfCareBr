import { AppError } from '.'

export class InvalidCredentialsError extends AppError {
  constructor() {
    super({
      name: 'InvalidCredentialsError',
      message: 'Credenciais inválidas',
    })
  }
}
