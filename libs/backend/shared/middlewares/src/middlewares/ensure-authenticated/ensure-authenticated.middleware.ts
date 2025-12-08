import { HttpResponse, Middleware, User, ok, unauthorized } from '@backend/shared/application'
import { appConfig } from '@backend/shared/config'
import { JsonWebTokenJwtProvider, JwtProviderInterface } from '@backend/shared/providers'
import { Jwt, Uuid } from '@backend/shared/value-objects'

import { AccessTokenRequiredError, InvalidAccessTokenError } from './errors'

export enum UserType {
  USER = 'user',
  PSYCHOLOGIST = 'psychologist',
}

type EnsureAuthenticatedMiddlewareRequest = {
  accessToken?: string
  user?: User
}

type Model = AccessTokenRequiredError | InvalidAccessTokenError | { user: User }

export class EnsureAuthenticatedMiddleware implements Middleware {
  private jwtProvider: JwtProviderInterface
  private usersType: UserType[]

  constructor(usersType: UserType[]) {
    this.usersType = usersType
    this.jwtProvider = new JsonWebTokenJwtProvider()
  }

  async handle(request: EnsureAuthenticatedMiddlewareRequest): Promise<HttpResponse<Model>> {
    const accessToken = request.accessToken
    if (!accessToken) {
      return unauthorized(new AccessTokenRequiredError())
    }
    const accessTokenOrError = Jwt.create(accessToken)
    if (accessTokenOrError.isLeft()) {
      return unauthorized(new InvalidAccessTokenError())
    }

    for (const userType of this.usersType) {
      if (userType === UserType.USER) {
        const tokenPayloadOrError = this.jwtProvider.verify(
          accessToken,
          appConfig.jwt.user.accessToken.secret
        )

        if (tokenPayloadOrError.isRight()) {
          const userIdOrError = Uuid.create(tokenPayloadOrError.value.sub)
          if (userIdOrError.isLeft()) return unauthorized(new InvalidAccessTokenError())

          return ok({
            user: { id: userIdOrError.value },
          })
        }
      }

      if (userType === UserType.PSYCHOLOGIST) {
        const tokenPayloadOrError = this.jwtProvider.verify(
          accessToken,
          appConfig.jwt.psychologist.accessToken.secret
        )

        if (tokenPayloadOrError.isRight()) {
          const psychologistIdOrError = Uuid.create(tokenPayloadOrError.value.sub)
          if (psychologistIdOrError.isLeft()) return unauthorized(new InvalidAccessTokenError())

          return ok({
            user: { id: psychologistIdOrError.value },
          })
        }
      }
    }

    return unauthorized(new InvalidAccessTokenError())
  }
}
