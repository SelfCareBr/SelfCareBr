import { HttpResponse, Middleware, ok, tooManyRequests } from '@backend/shared/application'
import {
  AuthenticatedRateLimiterProvider,
  RateLimiterProviderInterface,
} from '@backend/shared/providers'

import { TooManyRequestsError } from './errors'

type AuthenticatedRateLimiterMiddlewareRequest = {
  ip: string
}

type Model = TooManyRequestsError | null

export class AuthenticatedRateLimiterMiddleware implements Middleware {
  private activated: boolean
  private authenticatedRateLimiterProvider: RateLimiterProviderInterface | undefined

  constructor(activated: boolean) {
    this.activated = activated

    if (activated) {
      this.authenticatedRateLimiterProvider = new AuthenticatedRateLimiterProvider(activated)
    }
  }

  async handle(request: AuthenticatedRateLimiterMiddlewareRequest): Promise<HttpResponse<Model>> {
    if (!this.activated || !this.authenticatedRateLimiterProvider) return ok(null)

    const isBlocked = await this.authenticatedRateLimiterProvider.isBlocked({ key: request.ip })

    if (!isBlocked) return ok(null)

    return tooManyRequests(new TooManyRequestsError())
  }
}
