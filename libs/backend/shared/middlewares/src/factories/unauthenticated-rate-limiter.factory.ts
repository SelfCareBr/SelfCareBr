import { Middleware } from '@backend/shared/application'
import { appConfig, appConfigTypes } from '@backend/shared/config'

import { UnauthenticatedRateLimiterMiddleware } from '../middlewares'

export function makeUnauthenticatedRateLimiterMiddleware(): Middleware {
  if (appConfig.node.env === appConfigTypes.node.TEST) {
    return new UnauthenticatedRateLimiterMiddleware(false)
  } else {
    return new UnauthenticatedRateLimiterMiddleware(appConfig.rateLimiter.isActivated)
  }
}
