import jwt from 'jsonwebtoken'

import type { TokenPayload, TokenProvider } from './token-provider'

export class JwtTokenProvider implements TokenProvider {
  constructor(
    private readonly secret: string,
    private readonly defaultExpiresIn = '15m'
  ) {}
  sign(payload: TokenPayload, options?: { expiresIn?: string }): string {
    return jwt.sign(payload, this.secret, {
      expiresIn: options?.expiresIn ?? this.defaultExpiresIn,
    })
  }
  verify(token: string): TokenPayload {
    return jwt.verify(token, this.secret) as TokenPayload
  }
}
