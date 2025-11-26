/* eslint-disable no-console */
import { NodeEnvTypes } from './node.config'

export enum GeoDbCitiesDriverTypes {
  RAPIDAPI = 'RAPIDAPI',
  FAKE = 'FAKE',
}

if (process.env.NODE_ENV !== NodeEnvTypes.TEST) {
  const driver = process.env.GEODB_DRIVER

  if (!Object.values(GeoDbCitiesDriverTypes).includes(driver as GeoDbCitiesDriverTypes)) {
    console.error("GEODB_DRIVER isn't valid")
  }

  if (driver === GeoDbCitiesDriverTypes.RAPIDAPI) {
    if (!process.env.GEODB_RAPIDAPI_KEY) {
      console.error('GEODB_RAPIDAPI_KEY must be defined in .env for RAPIDAPI driver')
    }
  }
}

export const geoDbCitiesConfig = {
  driver: process.env.GEODB_DRIVER ?? GeoDbCitiesDriverTypes.FAKE,
  rapidApi: {
    key: process.env.GEODB_RAPIDAPI_KEY ?? '',
    host: process.env.GEODB_RAPIDAPI_HOST ?? 'wft-geo-db.p.rapidapi.com',
    baseUrl: process.env.GEODB_BASE_URL ?? 'https://wft-geo-db.p.rapidapi.com/v1/geo',
  },
}
