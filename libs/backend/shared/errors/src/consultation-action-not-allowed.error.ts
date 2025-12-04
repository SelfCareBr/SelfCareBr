import { AppError } from '.'

export class ConsultationActionNotAllowedError extends AppError {
  constructor() {
    super({
      name: 'ConsultationActionNotAllowedError',
      message: 'Operação não permitida para esta consulta.',
    })
  }
}
