import { AppError } from '.'

export class ExpiredJwtTokenError extends AppError {
  constructor() {
    super({
      name: 'ExpiredJwtTokenError',
      message: 'Token expirado',
    })
  }
}
