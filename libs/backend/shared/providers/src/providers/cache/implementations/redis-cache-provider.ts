import { appConfig } from '@backend/shared/config'
import { RedisConnection } from '@backend/shared/database'
import { Redis as RedisClient } from 'ioredis'

import { CacheProviderInterface, SaveInput } from '../cache-provider.interface'

export class RedisCacheProvider implements CacheProviderInterface {
  private activated: boolean
  private redisConnection: RedisConnection
  private client: RedisClient
  private cachePrefix = 'cache'

  constructor(activated: boolean) {
    this.activated = activated
    this.redisConnection = new RedisConnection({
      ...appConfig.cache.redis,
      type: 'CACHE',
    })
    this.client = this.redisConnection.getCacheClient()
  }

  async save({ key, value }: SaveInput): Promise<void> {
    if (this.activated && this.isConnected()) {
      await this.client.set(
        `${this.cachePrefix}:${key}`,
        JSON.stringify(value),
        'PX',
        appConfig.cache.expirationTimeMilliseconds
      )
    }
  }

  async recover<T>(key: string): Promise<T | null> {
    if (!this.activated || !this.isConnected()) return null

    const data = await this.client.get(`${this.cachePrefix}:${key}`)
    if (!data) return null

    return JSON.parse(data) as T
  }

  async recoverMany<T>(prefix: string): Promise<T[]> {
    if (!this.activated || !this.isConnected()) return []

    const keys = await this.getKeysByPrefix(prefix)

    if (!keys.length) return []

    const data = await this.client.mget(keys)

    const result = data.filter((item) => item !== null) as string[]

    if (!result.length) return []

    return result.map((item) => JSON.parse(item))
  }

  async getKeysByPrefix(prefix: string): Promise<string[]> {
    if (!this.activated || !this.isConnected()) return []

    const keys = await this.client.keys(`${this.cachePrefix}:${prefix}:*`)

    return keys
  }

  async invalidate(key: string): Promise<void> {
    if (this.activated && this.isConnected()) {
      await this.client.del(`${this.cachePrefix}:${key}`)
    }
  }

  async invalidatePrefix(prefix: string): Promise<void> {
    if (this.activated && this.isConnected()) {
      const keys = await this.client.keys(`${this.cachePrefix}:${prefix}:*`)

      const pipeline = this.client.pipeline()

      keys.forEach((key) => {
        pipeline.del(key)
      })

      await pipeline.exec()
    }
  }

  private isConnected(): boolean {
    return this.redisConnection.getCacheStatus()
  }
}
