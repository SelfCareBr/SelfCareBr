import { appConfig } from '@backend/shared/config'
import { Either, left, right } from '@backend/shared/contracts'
import { GeoDBCitiesProviderError } from '@backend/shared/errors'
import axios from 'axios'

import {
  CitiesProviderInterface,
  CityItem,
  ListCitiesQuery,
  ListCitiesResult,
} from '../list-cities-provider.interface'

const defaultParams = {
  types: 'CITY',
  countryIds: ['BR', 'US'].join(','),
  languageCode: 'pt_BR',
}

export class RapidApiGeoDbCitiesProvider implements CitiesProviderInterface {
  private client = axios.create({
    baseURL: appConfig.geoDbCities.rapidApi.baseUrl,
    headers: {
      'X-RapidAPI-Key': appConfig.geoDbCities.rapidApi.key,
      'X-RapidAPI-Host': appConfig.geoDbCities.rapidApi.host,
    },
  })

  async listCities(
    query: ListCitiesQuery
  ): Promise<Either<GeoDBCitiesProviderError, ListCitiesResult>> {
    try {
      const response = await this.client.get<{ data: CityItem[] }>('/cities', {
        params: {
          namePrefix: query.namePrefix.value,
          ...defaultParams,
        },
      })

      if (response.status !== 200) return left(new GeoDBCitiesProviderError(response.data))

      const dataWithoutDuplicates = response.data.data.reduce(
        (dataWithoutDuplicates: CityItem[], currCity) => {
          const cityOnList = dataWithoutDuplicates.find(
            (city) =>
              city.name === currCity.name &&
              city.regionCode === currCity.regionCode &&
              city.countryCode === currCity.countryCode
          )

          if (!cityOnList) {
            dataWithoutDuplicates = dataWithoutDuplicates.concat(currCity)
          }

          return dataWithoutDuplicates
        },
        []
      )

      return right(dataWithoutDuplicates)
    } catch (error) {
      return left(new GeoDBCitiesProviderError(error))
    }
  }

  async findCityByCoordinate(query: {
    latitude: number
    longitude: number
  }): Promise<Either<GeoDBCitiesProviderError, CityItem | null>> {
    try {
      const response = await this.client.get<{ data: CityItem[] }>(
        `/locations/${query.latitude}${query.longitude}/nearbyCities`,
        {
          params: {
            limit: 1,
            radius: 100,
            distanceUnit: 'KM',
            ...defaultParams,
          },
        }
      )

      if (response.status !== 200) return left(new GeoDBCitiesProviderError(response.data))

      const [first] = response.data.data
      return right(first ?? null)
    } catch (error) {
      return left(new GeoDBCitiesProviderError(error))
    }
  }
}
