import { Middleware } from '@backend/shared/application'
import { appConfig, appConfigTypes } from '@backend/shared/config'

import { AuthenticatedRateLimiterMiddleware } from '../middlewares/rate-limiter'

export function makeAuthenticatedRateLimiterMiddleware(): Middleware {
  if (appConfig.node.env === appConfigTypes.node.TEST) {
    return new AuthenticatedRateLimiterMiddleware(false)
  } else {
    return new AuthenticatedRateLimiterMiddleware(appConfig.rateLimiter.isActivated)
  }
}
