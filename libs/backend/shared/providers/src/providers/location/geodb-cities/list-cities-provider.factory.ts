import { appConfig, appConfigTypes } from '@backend/shared/config'

import { FakeGeoDbCitiesProvider } from './implementations/fake-geodb-cities.provider'
import { RapidApiGeoDbCitiesProvider } from './implementations/rapidapi-geodb-cities.provider'
import { CitiesProviderInterface } from './list-cities-provider.interface'

export function makeListCitiesProvider(): CitiesProviderInterface {
  if (
    appConfig.node.env === appConfigTypes.node.TEST ||
    appConfig.geoDbCities.driver === appConfigTypes.geoDbCities.FAKE
  ) {
    return new FakeGeoDbCitiesProvider()
  }

  return new RapidApiGeoDbCitiesProvider()
}
