import { t } from './translation-util'

export class InvalidNameError extends Error {
  constructor() {
    super(t('errors.invalid-name') ?? 'Nome e Sobrenome obrigatórios')
  }
}
