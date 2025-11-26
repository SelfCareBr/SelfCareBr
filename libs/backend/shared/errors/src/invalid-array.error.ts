import { AppError } from '.'

export class InvalidArrayError extends AppError {
  constructor(arrayName: string) {
    super({
      name: 'InvalidArrayError',
      message: `O array ${arrayName} é invalido.`,
    })
  }
}
