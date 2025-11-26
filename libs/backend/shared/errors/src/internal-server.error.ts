import { AppError } from '.'

export class InternalServerError extends AppError {
  constructor() {
    super({
      name: 'InternalServerError',
      message: 'Um erro inesperado aconteceu! Tente novamente!',
    })
  }
}
