import { appConfig, appConfigTypes } from '@backend/shared/config'

import { BCryptHashProvider, FakeHashProvider, HashProviderInterface } from '.'

export function makeHashProvider(): HashProviderInterface {
  if (appConfig.node.env === appConfigTypes.node.TEST) {
    return new FakeHashProvider()
  } else {
    return new BCryptHashProvider()
  }
}
