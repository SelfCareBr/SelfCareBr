import { AppError } from '.'

export class DuplicatedAvailabilityTimeError extends AppError {
  constructor() {
    super({
      name: 'DuplicatedAvailabilityTimeError',
      message: 'Não é permitido repetir horários na mesma disponibilidade.',
    })
  }
}
