import { t } from './translation-util'

export class CreditCardNumberInvalidError extends Error {
  constructor() {
    super(t('errors.credit-card-number-invalid') ?? 'Número do cartão é inválido')
  }
}
