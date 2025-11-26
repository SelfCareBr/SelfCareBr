import { Either } from '@backend/shared/contracts'
import { ExpiredJwtTokenError, InvalidJwtTokenError } from '@backend/shared/errors'

export interface CreateJwtProvider {
  payload?: {
    isActivated?: boolean
  }
  subject: string
  expiresIn: string
}

export interface JwtTokenPayload {
  payload?: {
    isActivated?: boolean
  }
  exp: number
  sub: string
  iss?: string
  aud?: string
}

export interface JwtDecodedPayload {
  header: any
  payload: any
}

export interface JwtProviderInterface {
  create(data: CreateJwtProvider, secret: string): string
  verify(
    token: string,
    secret: string
  ): Either<InvalidJwtTokenError | ExpiredJwtTokenError, JwtTokenPayload>
  decode(token: string): JwtDecodedPayload
}
