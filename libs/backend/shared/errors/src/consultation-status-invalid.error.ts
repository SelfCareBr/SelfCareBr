import { AppError } from '.'

export class ConsultationStatusInvalidError extends AppError {
  constructor() {
    super({
      name: 'ConsultationStatusInvalidError',
      message: 'A consulta não está em um estado que permita esta operação.',
    })
  }
}
