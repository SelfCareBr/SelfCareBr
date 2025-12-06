import 'dotenv/config'

import { apiConfig, ApiEnvTypes } from './api.config'
import { cacheConfig, CacheTypes } from './cache.config'
import { geoDbCitiesConfig, GeoDbCitiesDriverTypes } from './geodb-cities.config'
import { jwtConfig } from './jwt.config'
import { mailConfig, MailTypes } from './mail.config'
import { nodeConfig, NodeEnvTypes } from './node.config'
import { paymentsConfig, PaymentsDriverTypes } from './payments.config'
import { queueConfig } from './queue.config'
import { rateLimiterConfig } from './rate-limiter.config'
import { smsConfig, SmsTypes } from './sms.config'
import { storageConfig, StorageTypes } from './storage.config'
import { templateConfig } from './template.config'
import { videoConfig } from './video.config'
import { walletConfig } from './wallet.config'

export const appConfig = {
  node: nodeConfig,
  api: apiConfig,
  storage: storageConfig,
  jwt: jwtConfig,
  geoDbCities: geoDbCitiesConfig,
  cache: cacheConfig,
  rateLimiter: rateLimiterConfig,
  queue: queueConfig,
  mail: mailConfig,
  sms: smsConfig,
  template: templateConfig,
  video: videoConfig,
  wallet: walletConfig,
  payments: paymentsConfig,
}

export const appConfigTypes = {
  api: ApiEnvTypes,
  node: NodeEnvTypes,
  storage: StorageTypes,
  cache: CacheTypes,
  sms: SmsTypes,
  mail: MailTypes,
  geoDbCities: GeoDbCitiesDriverTypes,
  payments: PaymentsDriverTypes,
}
