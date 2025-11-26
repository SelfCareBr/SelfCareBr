import { AppError } from '@backend/shared/errors'

export class TooManyRequestsError extends AppError {
  constructor() {
    super({
      name: 'TooManyRequestsError',
      message: 'Muitas requisições!',
    })
  }
}
