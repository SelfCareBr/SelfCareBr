import { appConfig } from '@backend/shared/config'
import { JwtProviderInterface } from '@backend/shared/providers'

import { User } from '../../entities'

type ServiceInput = {
  user: User
}

export type ServiceOutput = {
  accessToken: string
  refreshToken: string
}

export class AuthenticationTokensUserService {
  constructor(private jwtProvider: JwtProviderInterface) {}

  public async generate(input: ServiceInput): Promise<ServiceOutput> {
    const accessToken = this.jwtProvider.create(
      {
        subject: input.user.id.value,
        expiresIn: appConfig.jwt.user.accessToken.expiresIn,
      },
      appConfig.jwt.user.accessToken.secret
    )

    const refreshToken = this.jwtProvider.create(
      {
        subject: input.user.id.value,
        expiresIn: appConfig.jwt.user.refreshToken.expiresIn,
      },
      appConfig.jwt.user.refreshToken.secret
    )

    return {
      accessToken,
      refreshToken,
    }
  }
}
