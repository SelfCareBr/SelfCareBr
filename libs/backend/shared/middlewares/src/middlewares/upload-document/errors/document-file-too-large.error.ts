import { AppError } from '@backend/shared/errors'

export class DocumentFileTooLargeError extends AppError {
  constructor() {
    super({
      name: 'DocumentFileTooLargeError',
      message: 'O documento é muito grande!',
    })
  }
}
