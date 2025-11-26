import { AppError } from '@backend/shared/errors'

export class InvalidAccessTokenError extends AppError {
  constructor() {
    super({
      name: 'InvalidAccessTokenError',
      message: 'Access Token é inválido',
    })
  }
}
