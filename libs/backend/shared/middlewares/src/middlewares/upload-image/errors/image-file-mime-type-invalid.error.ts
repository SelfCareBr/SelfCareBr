import { AppError } from '@backend/shared/errors'

export class ImageFileMimeTypeInvalidError extends AppError {
  constructor(fileMimeType: string) {
    super({
      name: 'ImageFileMimeTypeInvalidError',
      message: `Imagem inválida! Não aceitamos imagens de extensão ${fileMimeType}`,
    })
  }
}
