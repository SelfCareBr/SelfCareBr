import { t } from './translation-util'

export class MinCharactersError extends Error {
  constructor(min: number) {
    super(t('errors.min-characters', { min }) ?? `Mínimo de ${min} caracteres`)
  }
}
