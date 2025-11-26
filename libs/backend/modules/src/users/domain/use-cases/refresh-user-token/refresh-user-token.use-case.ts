import { appConfig } from '@backend/shared/config'
import { InvalidRefreshTokenError } from '@backend/shared/errors'
import { JwtProviderInterface } from '@backend/shared/providers'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Jwt,
  Uuid,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import { Either, left, right } from '@shared/contracts'

import { UsersRepositoryInterface } from '../../contracts'
import { AuthenticationTokensUserService } from '../../services/authentication-tokens-user'

type Input = {
  refreshToken: Jwt
}

export namespace RefreshUserTokenUseCaseOutput {
  export type Error = InvalidRefreshTokenError | ValueObjectValueInvalidError
  export type Success = { accessToken: string; refreshToken: string }
}

export class RefreshUserTokenUseCase {
  constructor(
    private usersRepository: UsersRepositoryInterface,
    private jwtProvider: JwtProviderInterface,
    private authenticationTokensUserService: AuthenticationTokensUserService
  ) {}

  async execute(
    input: Input
  ): Promise<Either<RefreshUserTokenUseCaseOutput.Error, RefreshUserTokenUseCaseOutput.Success>> {
    const payloadOrError = this.jwtProvider.verify(
      input.refreshToken.value,
      appConfig.jwt.user.refreshToken.secret
    )
    if (payloadOrError.isLeft()) return left(new InvalidRefreshTokenError())

    const userId = payloadOrError.value.sub
    const userIdOrError = Uuid.create(userId)
    if (userIdOrError.isLeft()) return left(userIdOrError.value)

    const user = await this.usersRepository.findFirst({
      filter: {
        id: userIdOrError.value,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    if (!user) return left(new InvalidRefreshTokenError())
    if (!user.refreshToken) return left(new InvalidRefreshTokenError())

    const { accessToken, refreshToken } = await this.authenticationTokensUserService.generate({
      user,
    })

    user.changeRefreshToken(Jwt.create(refreshToken).value as Jwt)

    await this.usersRepository.save(user)

    return right({ accessToken, refreshToken })
  }
}
