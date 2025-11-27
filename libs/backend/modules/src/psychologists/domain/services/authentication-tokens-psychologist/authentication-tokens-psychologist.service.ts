import { appConfig } from '@backend/shared/config'
import { JwtProviderInterface } from '@backend/shared/providers'

import { Psychologist } from '../../entities'

type ServiceInput = {
  psychologist: Psychologist
}

export type ServiceOutput = {
  accessToken: string
  refreshToken: string
}

export class AuthenticationTokensPsychologistService {
  constructor(private jwtProvider: JwtProviderInterface) {}

  public async generate(input: ServiceInput): Promise<ServiceOutput> {
    const accessToken = this.jwtProvider.create(
      {
        subject: input.psychologist.id.value,
        expiresIn: appConfig.jwt.psychologist.accessToken.expiresIn,
      },
      appConfig.jwt.psychologist.accessToken.secret
    )

    const refreshToken = this.jwtProvider.create(
      {
        subject: input.psychologist.id.value,
        expiresIn: appConfig.jwt.psychologist.refreshToken.expiresIn,
      },
      appConfig.jwt.psychologist.refreshToken.secret
    )

    return {
      accessToken,
      refreshToken,
    }
  }
}
