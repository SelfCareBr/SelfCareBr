/* eslint-disable no-console */
import { NodeEnvTypes } from './node.config'

export enum CacheTypes {
  InMemory = 'IN_MEMORY',
  Redis = 'REDIS',
}

if (process.env.NODE_ENV !== NodeEnvTypes.TEST) {
  if (!process.env.CACHE_DRIVER) {
    console.error('CACHE_DRIVER not defined in .env')
  } else if (!Object.values(CacheTypes)?.includes(process.env.CACHE_DRIVER as CacheTypes)) {
    console.error("CACHE_DRIVER isn't valid")
  }
  if (!process.env.CACHE_REDIS_HOST) {
    console.error('CACHE_REDIS_HOST not defined in .env')
  }
  if (!process.env.CACHE_REDIS_PORT) {
    console.error('CACHE_REDIS_PORT not defined in .env')
  }
  if (!process.env.CACHE_REDIS_USERNAME) {
    console.error('CACHE_REDIS_USERNAME not defined in .env')
  }
  if (!process.env.CACHE_REDIS_PASSWORD) {
    console.error('CACHE_REDIS_PASSWORD not defined in .env')
  }
}

export const cacheConfig = {
  driver: process.env.CACHE_DRIVER ?? CacheTypes.Redis,
  redis: {
    host: process.env.CACHE_REDIS_HOST ?? 'localhost',
    username: process.env.CACHE_REDIS_USERNAME ?? '',
    password: process.env.CACHE_REDIS_PASSWORD ?? '',
    port: Number(process.env.CACHE_REDIS_PORT ?? 6379),
  },
  isActivated: process.env.CACHE_ACTIVATED === 'true',
  expirationTimeMilliseconds: 1000 * 60 * 60 * 24,
}
