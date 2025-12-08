import { AppError } from '.'

export class DuplicatedAvailabilityDayError extends AppError {
  constructor() {
    super({
      name: 'DuplicatedAvailabilityDayError',
      message: 'Não é permitido repetir o mesmo dia da semana na disponibilidade.',
    })
  }
}
