import { AppError } from '.'

export enum AlreadyExistsEntityTypes {
  USER = 'Usuário',
  PSYCHOLOGIST = 'Psicólogo',
}

export enum AlreadyExistsFieldTypes {
  ID = 'Identificador',
  CPF = 'CPF',
  CRP = 'CRP',
  PHONE = 'Telefone',
  EMAIL = 'Email',
}

interface AlreadyExistsErrorInput {
  entity: AlreadyExistsEntityTypes
  field: AlreadyExistsFieldTypes
}

export class AlreadyExistsError extends AppError {
  constructor(input: AlreadyExistsErrorInput) {
    super({
      name: 'AlreadyExistsError',
      message: `${input.entity} já cadastrado(a). ${input.field} existente.`,
    })
  }
}
