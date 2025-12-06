import { appConfig, appConfigTypes } from '@backend/shared/config'

import { FakePaymentsProvider } from './implementations/fake-payments.provider'
import { PaymentsProviderInterface } from './payment-provider.interface'

export function makePaymentsProvider(): PaymentsProviderInterface {
  if (appConfig.payments.driver === appConfigTypes.payments.FAKE) {
    return new FakePaymentsProvider()
  }

  // Placeholder for future real providers
  // eslint-disable-next-line no-console
  console.log('[PaymentsProvider] Driver não suportado, usando FakePaymentsProvider.')
  return new FakePaymentsProvider()
}
