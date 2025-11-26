/* eslint-disable no-console */
import { NodeEnvTypes } from './node.config'

if (process.env.NODE_ENV !== NodeEnvTypes.TEST) {
  if (!process.env.QUEUE_REDIS_HOST) {
    console.error('QUEUE_REDIS_HOST not defined in .env')
  }
  if (!process.env.QUEUE_REDIS_PORT) {
    console.error('QUEUE_REDIS_PORT not defined in .env')
  }
  if (!process.env.QUEUE_REDIS_USERNAME) {
    console.error('QUEUE_REDIS_USERNAME not defined in .env')
  }
  if (!process.env.QUEUE_REDIS_PASSWORD) {
    console.error('QUEUE_REDIS_PASSWORD not defined in .env')
  }
}

export const queueConfig = {
  redis: {
    host: process.env.QUEUE_REDIS_HOST ?? 'localhost',
    username: process.env.QUEUE_REDIS_USERNAME ?? '',
    password: process.env.QUEUE_REDIS_PASSWORD ?? '',
    port: process.env.QUEUE_REDIS_PORT ? Number(process.env.QUEUE_REDIS_PORT) : 6379,
  },
}
