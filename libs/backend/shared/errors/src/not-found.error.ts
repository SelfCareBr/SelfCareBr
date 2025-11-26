import { AppError } from '.'

export enum ListOfEntities {
  USER = 'Usuário',
  USER_CONFIRMATION_CODE = 'Código de Confirmação do Usuário',
  USER_SIGNATURE = 'Assinatura do Usuário',
  COUNTRY = 'País',
  STATE = 'Estado',
  CITY = 'Cidade',
  CATEGORY = 'Categoria',
  ESTABLISHMENT = 'Estabelecimento',
  ESTABLISHMENT_COUPON = 'Cupom do Estabelecimento',
  ESTABLISHMENT_IMAGE = 'Imagem do Estabelecimento',
  PLAN = 'Plano',
  BANNER = 'Banner',
  PAYMENT = 'Pagamento',
  BILLING_EVENT = 'Evento de Cobrança',
}

export class NotFoundError extends AppError {
  constructor(entity: ListOfEntities) {
    super({
      name: 'NotFoundError',
      message: `${entity} não encontrado(a)`,
    })
  }
}
