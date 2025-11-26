import { Either, left, right } from '@backend/shared/contracts'
import { GeoDBCitiesProviderError } from '@backend/shared/errors'

import {
  CitiesProviderInterface,
  ListCitiesQuery,
  ListCitiesResult,
  CityItem,
} from '../list-cities-provider.interface'

export class FakeGeoDbCitiesProvider implements CitiesProviderInterface {
  async listCities(
    _query: ListCitiesQuery
  ): Promise<Either<GeoDBCitiesProviderError, ListCitiesResult>> {
    const items = [
      {
        id: 3350606,
        wikiDataId: 'Q24668',
        type: 'CITY',
        city: 'Aixirivall',
        name: 'Aixirivall',
        country: 'Andorra',
        countryCode: 'AD',
        region: 'Sant Julià de Lòria',
        regionCode: '06',
        regionWdId: 'Q24282',
        latitude: 42.46245,
        longitude: 1.50209,
        population: 1025,
      },
      {
        id: 3216144,
        wikiDataId: 'Q24656',
        type: 'CITY',
        city: 'Aixovall',
        name: 'Aixovall',
        country: 'Andorra',
        countryCode: 'AD',
        region: 'Sant Julià de Lòria',
        regionCode: '06',
        regionWdId: 'Q24282',
        latitude: 42.47635833,
        longitude: 1.48949167,
        population: 69,
      },
      {
        id: 3406038,
        wikiDataId: 'Q4699394',
        type: 'CITY',
        city: 'Aixàs',
        name: 'Aixàs',
        country: 'Andorra',
        countryCode: 'AD',
        region: 'Sant Julià de Lòria',
        regionCode: '06',
        regionWdId: 'Q24282',
        latitude: 42.48638889,
        longitude: 1.46722222,
        population: 0,
      },
      {
        id: 397,
        wikiDataId: 'Q1863',
        type: 'CITY',
        city: 'Andorra la Vella',
        name: 'Andorra la Vella',
        country: 'Andorra',
        countryCode: 'AD',
        region: 'Andorra la Vella',
        regionCode: '07',
        regionWdId: 'Q2522163',
        latitude: 42.507222222,
        longitude: 1.522222222,
        population: 24042,
      },
      {
        id: 3360277,
        wikiDataId: 'Q24475',
        type: 'CITY',
        city: 'Ansalonga',
        name: 'Ansalonga',
        country: 'Andorra',
        countryCode: 'AD',
        region: 'Ordino',
        regionCode: '05',
        regionWdId: 'Q24272',
        latitude: 42.568443,
        longitude: 1.521571,
        population: 0,
      },
    ]

    return right(items)
  }

  async findCityByCoordinate(query: {
    latitude: number
    longitude: number
  }): Promise<Either<GeoDBCitiesProviderError, CityItem | null>> {
    if (query.latitude === 1 && query.longitude === 1) return right(null)
    if (query.latitude === -1 && query.longitude === -1)
      return left(new GeoDBCitiesProviderError({}))

    return right({
      id: 397,
      wikiDataId: 'Q1863',
      type: 'CITY',
      city: 'Andorra la Vella',
      name: 'Andorra la Vella',
      country: 'Andorra',
      countryCode: 'AD',
      region: 'Andorra la Vella',
      regionCode: '07',
      regionWdId: 'Q2522163',
      latitude: 42.5072222,
      longitude: 1.5222222,
      population: 24042,
    })
  }
}
