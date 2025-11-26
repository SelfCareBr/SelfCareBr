import { HttpResponse, Middleware, ok, tooManyRequests } from '@backend/shared/application'
import {
  RateLimiterProviderInterface,
  UnauthenticatedRateLimiterProvider,
} from '@backend/shared/providers'

import { TooManyRequestsError } from './errors'

type UnauthenticatedRateLimiterMiddlewareRequest = {
  ip: string
  originalUrl: string
  body: any
}

type Model = TooManyRequestsError | null

export class UnauthenticatedRateLimiterMiddleware implements Middleware {
  private activated: boolean
  private unauthenticatedRateLimiterProvider: RateLimiterProviderInterface | undefined

  constructor(activated: boolean) {
    this.activated = activated

    if (activated) {
      this.unauthenticatedRateLimiterProvider = new UnauthenticatedRateLimiterProvider(activated)
    }
  }

  async handle(request: UnauthenticatedRateLimiterMiddlewareRequest): Promise<HttpResponse<Model>> {
    if (!this.activated || !this.unauthenticatedRateLimiterProvider) return ok(null)

    const { cpf } = request.body
    const key = cpf
      ? `${request.originalUrl}:${request.ip}:${cpf}`
      : `${request.originalUrl}:${request.ip}`

    const isBlocked = await this.unauthenticatedRateLimiterProvider.isBlocked({ key })

    if (!isBlocked) return ok(null)

    return tooManyRequests(new TooManyRequestsError())
  }
}
