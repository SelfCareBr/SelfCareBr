import { appConfig } from '@backend/shared/config'

import { CacheProviderInterface, SaveInput } from '../cache-provider.interface'

const EXPIRATION_DATE_IN_MILLISECONDS = Date.now() + appConfig.cache.expirationTimeMilliseconds

interface ICacheItem {
  value: string
  expiration: number
}

export class InMemoryCacheProvider implements CacheProviderInterface {
  private activated: boolean
  private cache: { [key: string]: ICacheItem } = {}

  constructor(activated: boolean) {
    this.activated = activated
  }

  async save({ key, value }: SaveInput): Promise<void> {
    if (!this.activated) return

    this.cache[key] = { value: JSON.stringify(value), expiration: EXPIRATION_DATE_IN_MILLISECONDS }
  }

  async recover<T>(key: string): Promise<T | null> {
    if (!this.activated) return null

    const item = this.cache[key]
    if (!item || item.expiration < Date.now()) return null

    return JSON.parse(item.value) as T
  }

  async recoverMany<T>(prefix: string): Promise<T[]> {
    if (!this.activated) return []

    const keys = await this.getKeysByPrefix(prefix)
    const data: T[] = []

    for (const key of keys) {
      const item = this.cache[key]
      if (item && item.expiration >= Date.now()) {
        data.push(JSON.parse(item.value) as T)
      }
    }

    return data
  }

  async getKeysByPrefix(prefix: string): Promise<string[]> {
    if (!this.activated) return []

    const keys = Object.keys(this.cache).filter((key) => key.startsWith(prefix))

    return keys
  }

  async invalidate(key: string): Promise<void> {
    if (this.activated) {
      delete this.cache[key]
    }
  }

  async invalidatePrefix(prefix: string): Promise<void> {
    if (this.activated) {
      const keys = await this.getKeysByPrefix(prefix)

      keys.forEach((key) => {
        delete this.cache[key]
      })
    }
  }
}
