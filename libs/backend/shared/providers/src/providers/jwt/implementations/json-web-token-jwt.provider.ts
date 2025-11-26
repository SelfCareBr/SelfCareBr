import { Either, left, right } from '@backend/shared/contracts'
import { ExpiredJwtTokenError, InvalidJwtTokenError } from '@backend/shared/errors'
import * as jwt from 'jsonwebtoken'

import {
  CreateJwtProvider,
  JwtDecodedPayload,
  JwtProviderInterface,
  JwtTokenPayload,
} from '../jwt-provider.interface'

export class JsonWebTokenJwtProvider implements JwtProviderInterface {
  create({ subject, expiresIn, payload }: CreateJwtProvider, secret: string): string {
    return jwt.sign({ payload }, secret, { subject, expiresIn })
  }

  verify(
    token: string,
    secret: string
  ): Either<InvalidJwtTokenError | ExpiredJwtTokenError, JwtTokenPayload> {
    try {
      const payload = jwt.verify(token, secret) as JwtTokenPayload
      return right(payload)
    } catch (err) {
      if (err instanceof jwt.TokenExpiredError) {
        return left(new ExpiredJwtTokenError())
      }
      if (err instanceof jwt.JsonWebTokenError) {
        return left(new InvalidJwtTokenError())
      }
      throw err
    }
  }

  decode(token: string): JwtDecodedPayload {
    return jwt.decode(token, { complete: true }) as JwtDecodedPayload
  }
}
