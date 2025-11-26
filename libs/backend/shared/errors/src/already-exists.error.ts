import { AppError } from '.'

export enum AlreadyExistsEntityTypes {
  USER = 'Usuário',
  COUNTRY = 'País',
  STATE = 'Estado',
  CITY = 'Cidade',
  CATEGORY = 'Categoria',
  ESTABLISHMENT = 'Estabelecimento',
  COUPON = 'Cupom',
  PLAN = 'Plano',
  PAYMENT = 'Pagamento',
  BILLING_EVENT = 'Evento de Cobrança',
}

export enum AlreadyExistsFieldTypes {
  ID = 'Identificador',
  PHONE = 'Telefone',
  EMAIL = 'Email',
  CPF = 'CPF',
  NAME = 'Nome',
  CNPJ = 'CNPJ',
  COUPON_CODE = 'Código do Cupom',
  INVOICE_ID = 'Identificador de Fatura',
  STRIPE_EVENT_ID = 'Identificador do Evento Stripe',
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
