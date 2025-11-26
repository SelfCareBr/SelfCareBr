import { AppError } from '@backend/shared/errors'

export class DocumentFileRequiredError extends AppError {
  constructor() {
    super({
      name: 'DocumentFileRequiredError',
      message: 'Um arquivo de documento é obrigatório!',
    })
  }
}
