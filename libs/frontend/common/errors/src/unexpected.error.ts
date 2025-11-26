import { t } from './translation-util'

export class UnexpectedError extends Error {
  constructor() {
    super(t('errors.unexpected-error') ?? 'Ocorreu um erro inesperado')
  }
}
