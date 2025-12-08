import { AppError } from '.'

export class ConsultationAlreadyBookedError extends AppError {
  constructor() {
    super({
      name: 'ConsultationAlreadyBookedError',
      message: 'Este horário já foi agendado.',
    })
  }
}
