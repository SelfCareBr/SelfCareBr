import 'dotenv/config'

import { apiConfig, ApiEnvTypes } from './api.config'
import { cacheConfig, CacheTypes } from './cache.config'
import { geoDbCitiesConfig, GeoDbCitiesDriverTypes } from './geodb-cities.config'
import { jwtConfig } from './jwt.config'
import { nodeConfig, NodeEnvTypes } from './node.config'
import { queueConfig } from './queue.config'
import { rateLimiterConfig } from './rate-limiter.config'
// removed unused configs: apple, billing, discord, google, mail, sms
import { storageConfig, StorageTypes } from './storage.config'
import { templateConfig } from './template.config'

export const appConfig = {
  node: nodeConfig,
  api: apiConfig,
  storage: storageConfig,
  jwt: jwtConfig,
  geoDbCities: geoDbCitiesConfig,
  cache: cacheConfig,
  rateLimiter: rateLimiterConfig,
  queue: queueConfig,
  template: templateConfig,
}

export const appConfigTypes = {
  api: ApiEnvTypes,
  node: NodeEnvTypes,
  storage: StorageTypes,
  cache: CacheTypes,
  geoDbCities: GeoDbCitiesDriverTypes,
}
