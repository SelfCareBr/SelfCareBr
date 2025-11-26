import { t } from './translation-util'

export class CreditCardExpirationInvalid extends Error {
  constructor() {
    super(t('errors.credit-card-expiration-invalid') ?? 'Expiração Inválida')
  }
}
