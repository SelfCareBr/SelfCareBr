import { AppError } from '@backend/shared/errors'

export class ValueObjectValueInvalidError extends AppError {
  constructor(value: any, className: string) {
    super({
      name: 'ValueObjectValueInvalidError',
      message: `${className} é inválido`,
      body: value,
    })
  }
}
