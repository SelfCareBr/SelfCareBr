import { Either } from '@backend/shared/contracts'
import { GeoDBCitiesProviderError } from '@backend/shared/errors'
import { SearchTerm } from '@backend/shared/value-objects'

export type ListCitiesQuery = {
  namePrefix: SearchTerm
}

export type CityItem = {
  id: number
  wikiDataId: string
  type: string
  city: string
  name: string
  country: string
  countryCode: string
  region: string
  regionCode: string
  regionWdId: string
  latitude: number
  longitude: number
  population: number
}

export type ListCitiesResult = CityItem[]

export interface CitiesProviderInterface {
  listCities(query: ListCitiesQuery): Promise<Either<GeoDBCitiesProviderError, ListCitiesResult>>
  findCityByCoordinate(query: {
    latitude: number
    longitude: number
  }): Promise<Either<GeoDBCitiesProviderError, CityItem | null>>
}
