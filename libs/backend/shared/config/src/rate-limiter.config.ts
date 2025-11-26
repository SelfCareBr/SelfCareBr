/* eslint-disable no-console */
import { NodeEnvTypes } from './node.config'

if (process.env.NODE_ENV !== NodeEnvTypes.TEST) {
  if (!process.env.RATE_LIMITER_REDIS_HOST) {
    console.error('RATE_LIMITER_REDIS_HOST not defined in .env')
  }
  if (!process.env.RATE_LIMITER_REDIS_PORT) {
    console.error('RATE_LIMITER_REDIS_PORT not defined in .env')
  }
  if (!process.env.RATE_LIMITER_REDIS_USERNAME) {
    console.error('RATE_LIMITER_REDIS_USERNAME not defined in .env')
  }
  if (!process.env.RATE_LIMITER_REDIS_PASSWORD) {
    console.error('RATE_LIMITER_REDIS_PASSWORD not defined in .env')
  }
}

export const rateLimiterConfig = {
  isActivated: process.env.RATE_LIMITER_ACTIVATED === 'true',
  redis: {
    host: process.env.RATE_LIMITER_REDIS_HOST ?? 'localhost',
    username: process.env.RATE_LIMITER_REDIS_USERNAME ?? '',
    password: process.env.RATE_LIMITER_REDIS_PASSWORD ?? '',
    port: process.env.RATE_LIMITER_REDIS_PORT ? Number(process.env.RATE_LIMITER_REDIS_PORT) : 6379,
  },
}
