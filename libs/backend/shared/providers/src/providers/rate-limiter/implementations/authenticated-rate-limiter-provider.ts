import { appConfig } from '@backend/shared/config'
import { RedisConnection } from '@backend/shared/database'
import { RateLimiterRedis } from 'rate-limiter-flexible'

import {
  RateLimiterProviderInterface,
  ConsumeInput,
  ResetInput,
} from '../rate-limiter-provider.interface'

export class AuthenticatedRateLimiterProvider implements RateLimiterProviderInterface {
  private activated: boolean
  private limiter: RateLimiterRedis | undefined
  private keyPrefix = 'rateLimit:authenticated'

  constructor(activated: boolean) {
    this.activated = activated

    const redisRateLimiterConnection = new RedisConnection({
      ...appConfig.rateLimiter.redis,
      type: 'RATE_LIMITER',
    })

    if (activated) {
      this.limiter = new RateLimiterRedis({
        storeClient: redisRateLimiterConnection.getRateLimiterClient(),
        keyPrefix: this.keyPrefix,
        points: 10,
        duration: 5,
      })
    }
  }

  async isBlocked(input: ConsumeInput): Promise<boolean> {
    if (!this.activated || !this.limiter) return false

    try {
      await this.limiter.consume(input.key)
      return false
      /* eslint-disable @typescript-eslint/no-unused-vars */
    } catch (err) {
      return true
    }
  }

  async reset(input: ResetInput): Promise<void> {
    if (this.activated && this.limiter) {
      await this.limiter.delete(input.key)
    }
  }
}
