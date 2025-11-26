import { t } from './translation-util'

export class RequiredFieldError extends Error {
  constructor() {
    super(t('errors.required-field') ?? 'Campo obrigatório')
  }
}
