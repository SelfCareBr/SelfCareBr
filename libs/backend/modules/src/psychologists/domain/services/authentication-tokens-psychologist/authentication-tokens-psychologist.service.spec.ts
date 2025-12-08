import { JwtProviderInterface, makeJwtProvider } from '@backend/shared/providers'

import { Psychologist, createFakePsychologist } from '../../entities'
import { AuthenticationTokensPsychologistService } from './authentication-tokens-psychologist.service'

describe('Service - AuthenticationTokensPsychologist', () => {
  let jwtProvider: JwtProviderInterface
  let authenticationTokensPsychologistService: AuthenticationTokensPsychologistService
  let psychologist: Psychologist

  beforeEach(() => {
    psychologist = createFakePsychologist()

    jwtProvider = makeJwtProvider()
    authenticationTokensPsychologistService = new AuthenticationTokensPsychologistService(
      jwtProvider
    )
  })

  test('generate', async () => {
    const result = await authenticationTokensPsychologistService.generate({ psychologist })

    expect(result).toHaveProperty('accessToken')
    expect(result).toHaveProperty('refreshToken')
  })
})
