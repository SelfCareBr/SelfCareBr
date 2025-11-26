import { appConfig } from '@backend/shared/config'
import { RedisConnection } from '@backend/shared/database'
import { RateLimiterRedis } from 'rate-limiter-flexible'

import {
  RateLimiterProviderInterface,
  ConsumeInput,
  ResetInput,
} from '../rate-limiter-provider.interface'

export class UnauthenticatedRateLimiterProvider implements RateLimiterProviderInterface {
  private activated: boolean
  private limiter: RateLimiterRedis | undefined
  private limiterConsecutiveOutOfLimits: RateLimiterRedis | undefined
  private keyPrefix = 'rateLimit:unauthenticated'

  constructor(activated: boolean) {
    this.activated = activated

    const redisRateLimiterConnection = new RedisConnection({
      ...appConfig.rateLimiter.redis,
      type: 'RATE_LIMITER',
    })

    if (activated) {
      this.limiter = new RateLimiterRedis({
        storeClient: redisRateLimiterConnection.getRateLimiterClient(),
        keyPrefix: `${this.keyPrefix}:rateLimit`,
        points: 10,
        duration: 5,
      })

      this.limiterConsecutiveOutOfLimits = new RateLimiterRedis({
        storeClient: redisRateLimiterConnection.getRateLimiterClient(),
        keyPrefix: `${this.keyPrefix}:login_consecutive_out_of_limits`,
        points: 99999,
        duration: 0,
      })
    }
  }

  async isBlocked(input: ConsumeInput): Promise<boolean> {
    if (!this.activated || !this.limiter || !this.limiterConsecutiveOutOfLimits) return false

    try {
      const resConsume = await this.limiter.consume(input.key)

      if (resConsume.remainingPoints <= 0) {
        const resPenalty = await this.limiterConsecutiveOutOfLimits.penalty(input.key)

        this.limiter.block(input.key, getFibonacciBlockDuration(resPenalty.consumedPoints))
      }

      return false
      /* eslint-disable @typescript-eslint/no-unused-vars */
    } catch (err) {
      return true
    }
  }

  async reset(input: ResetInput): Promise<void> {
    if (this.activated && this.limiterConsecutiveOutOfLimits) {
      await this.limiterConsecutiveOutOfLimits.delete(input.key)
    }
  }
}

function getFibonacciBlockDuration(countConsecutiveOutOfLimits: number): any {
  if (countConsecutiveOutOfLimits <= 1) {
    return 1
  }

  return (
    getFibonacciBlockDuration(countConsecutiveOutOfLimits - 1) +
    getFibonacciBlockDuration(countConsecutiveOutOfLimits - 2)
  )
}
