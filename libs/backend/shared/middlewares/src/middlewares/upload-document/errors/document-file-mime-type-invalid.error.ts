import { AppError } from '@backend/shared/errors'

export class DocumentFileMimeTypeInvalidError extends AppError {
  constructor(fileMimeType: string) {
    super({
      name: 'DocumentFileMimeTypeInvalidError',
      message: `Documento inválido! Não aceitamos documentos de extensão ${fileMimeType}`,
    })
  }
}
