import { AppError } from '@backend/shared/errors'

export class ImageFileTooLargeError extends AppError {
  constructor() {
    super({
      name: 'ImageFileTooLargeError',
      message: 'A imagem é muito grande!',
    })
  }
}
