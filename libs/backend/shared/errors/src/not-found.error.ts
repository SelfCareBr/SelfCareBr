import { AppError } from '.'

export enum ListOfEntities {
  USER = 'Usuário',
  USER_CONFIRMATION_CODE = 'Código de Confirmação do Usuário',
  PSYCHOLOGIST = 'Psicólogo',
  PSYCHOLOGIST_CONFIRMATION_CODE = 'Código de Confirmação do Psicólogo',
  CONSULTATION = 'Consulta',
  WALLET = 'Carteira',
}

export class NotFoundError extends AppError {
  constructor(entity: ListOfEntities) {
    super({
      name: 'NotFoundError',
      message: `${entity} não encontrado(a)`,
    })
  }
}
