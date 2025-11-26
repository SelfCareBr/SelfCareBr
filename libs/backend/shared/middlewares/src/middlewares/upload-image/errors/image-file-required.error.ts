import { AppError } from '@backend/shared/errors'

export class ImageFileRequiredError extends AppError {
  constructor() {
    super({
      name: 'ImageFileRequiredError',
      message: 'Um arquivo de imagem é obrigatório!',
    })
  }
}
