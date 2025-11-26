import { AppError } from '.'

export class DuplicatedImageNamesError extends AppError {
  constructor() {
    super({
      name: 'DuplicatedImageNamesError',
      message: 'Existem nomes de imagens duplicados.',
    })
  }
}
