import { t } from './translation-util'

export class InvalidPhoneError extends Error {
  constructor() {
    super(t('errors.invalid-phone') ?? 'Telefone Inválido')
  }
}
