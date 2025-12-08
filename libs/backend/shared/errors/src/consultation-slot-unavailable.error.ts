import { AppError } from '.'

export class ConsultationSlotUnavailableError extends AppError {
  constructor() {
    super({
      name: 'ConsultationSlotUnavailableError',
      message: 'O horário escolhido não está disponível na agenda do psicólogo.',
    })
  }
}
