import { JsonWebTokenJwtProvider, JwtProviderInterface } from '.'

export function makeJwtProvider(): JwtProviderInterface {
  return new JsonWebTokenJwtProvider()
}
