/* eslint-disable no-console */

import { appConfig, appConfigTypes } from '@backend/shared/config'
import { Redis as RedisClient } from 'ioredis'

type RedisConnectionCreateProps = {
  type: 'CACHE' | 'RATE_LIMITER' | 'QUEUE'
  host: string
  username: string
  password: string
  port: number
}

export class RedisConnection {
  private static cacheClient: RedisClient | undefined
  private static queueClient: RedisClient | undefined
  private static rateLimiterClient: RedisClient | undefined
  private cacheProps: RedisConnectionCreateProps | undefined
  private queueProps: RedisConnectionCreateProps | undefined
  private rateLimiterProps: RedisConnectionCreateProps | undefined

  constructor(props: RedisConnectionCreateProps) {
    if (props.type === 'CACHE') {
      this.cacheProps = props
    } else if (props.type === 'QUEUE') {
      this.queueProps = props
    } else {
      this.rateLimiterProps = props
    }
  }

  private createConnection(props?: RedisConnectionCreateProps): RedisClient {
    const redisClient = new RedisClient({
      host: props?.host,
      username: props?.username,
      password: props?.password,
      port: props?.port,
      maxRetriesPerRequest: null,
    })

    if (appConfig.node.env !== appConfigTypes.node.TEST) {
      this.checkStatus()
    }

    return redisClient
  }

  getCacheStatus() {
    return RedisConnection.cacheClient?.status === 'ready'
  }

  getQueueStatus() {
    return RedisConnection.queueClient?.status === 'ready'
  }

  getRateLimiterStatus() {
    return RedisConnection.rateLimiterClient?.status === 'ready'
  }

  private checkStatus() {
    RedisConnection.cacheClient?.on('ready', () => {
      console.log('[CACHE] Redis connected')
    })

    RedisConnection.queueClient?.on('ready', () => {
      console.log('[QUEUE] Redis connected')
    })

    RedisConnection.rateLimiterClient?.on('ready', () => {
      console.log('[RATE LIMITER] Redis connected')
    })

    RedisConnection.cacheClient?.on('error', (err) => {
      console.log('[CACHE] Redis connection error: ' + err)
    })

    RedisConnection.queueClient?.on('error', (err) => {
      console.log('[QUEUE] Redis connection error: ' + err)
    })

    RedisConnection.rateLimiterClient?.on('error', (err) => {
      console.log('[RATE LIMITER] Redis connection error: ' + err)
    })
  }

  getCacheClient() {
    if (!RedisConnection.cacheClient) {
      RedisConnection.cacheClient = this.createConnection(this.cacheProps)
    }
    return RedisConnection.cacheClient
  }

  getQueueClient() {
    if (!RedisConnection.queueClient) {
      RedisConnection.queueClient = this.createConnection(this.queueProps)
    }
    return RedisConnection.queueClient
  }

  getRateLimiterClient() {
    if (!RedisConnection.rateLimiterClient) {
      RedisConnection.rateLimiterClient = this.createConnection(this.rateLimiterProps)
    }
    return RedisConnection.rateLimiterClient
  }
}
