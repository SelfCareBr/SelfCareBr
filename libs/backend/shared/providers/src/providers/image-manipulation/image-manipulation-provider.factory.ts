import { appConfig, appConfigTypes } from '@backend/shared/config'

import {
  FakeImageManipulationProvider,
  ImageManipulationProviderInterface,
  SharpImageManipulationProvider,
} from '.'

export function makeImageManipulationProvider(): ImageManipulationProviderInterface {
  if (appConfig.node.env === appConfigTypes.node.TEST) {
    return new FakeImageManipulationProvider()
  } else {
    return new SharpImageManipulationProvider()
  }
}
