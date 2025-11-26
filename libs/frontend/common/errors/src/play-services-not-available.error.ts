import { t } from './translation-util'

export class PlayServicesNotAvailableError extends Error {
  constructor() {
    super(t('errors.play-services-not-available') ?? 'Serviço não disponível ou expirado')
  }
}
