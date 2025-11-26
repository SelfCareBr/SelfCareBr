import { t } from './translation-util'

export class MissingAuthenticationDataError extends Error {
  constructor() {
    super(t('errors.missing-authentication-data') ?? 'Alguns dados de autenticação estão ausentes')
  }
}
