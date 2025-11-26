export type TokenPayload = { sub: string }
export interface TokenProvider {
  sign(payload: TokenPayload, options?: { expiresIn?: string }): string
  verify(token: string): TokenPayload
}
