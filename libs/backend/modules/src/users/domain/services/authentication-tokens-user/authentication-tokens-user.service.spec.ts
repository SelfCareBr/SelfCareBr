import { JwtProviderInterface, makeJwtProvider } from '@backend/shared/providers'

import { User, createFakeUser } from '../../entities'
import { AuthenticationTokensUserService } from './authentication-tokens-user.service'

describe('Service - AuthenticationTokensUser', () => {
  let jwtProvider: JwtProviderInterface
  let authenticationTokensUserService: AuthenticationTokensUserService
  let user: User

  beforeEach(() => {
    user = createFakeUser()

    jwtProvider = makeJwtProvider()
    authenticationTokensUserService = new AuthenticationTokensUserService(jwtProvider)
  })

  test('generate', async () => {
    const result = await authenticationTokensUserService.generate({ user })

    expect(result).toHaveProperty('accessToken')
    expect(result).toHaveProperty('refreshToken')
  })
})
