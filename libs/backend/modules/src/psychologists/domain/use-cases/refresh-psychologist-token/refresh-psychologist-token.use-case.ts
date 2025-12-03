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

import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'
import { AuthenticationTokensPsychologistService } from '../../services/authentication-tokens-psychologist'

type Input = {
  refreshToken: Jwt
}

export namespace RefreshPsychologistTokenUseCaseOutput {
  export type Error = InvalidRefreshTokenError | ValueObjectValueInvalidError
  export type Success = { accessToken: string; refreshToken: string }
}

export class RefreshPsychologistTokenUseCase {
  constructor(
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private jwtProvider: JwtProviderInterface,
    private authenticationTokensPsychologistService: AuthenticationTokensPsychologistService
  ) {}

  async execute(
    input: Input
  ): Promise<
    Either<
      RefreshPsychologistTokenUseCaseOutput.Error,
      RefreshPsychologistTokenUseCaseOutput.Success
    >
  > {
    const payloadOrError = this.jwtProvider.verify(
      input.refreshToken.value,
      appConfig.jwt.psychologist.refreshToken.secret
    )
    if (payloadOrError.isLeft()) return left(new InvalidRefreshTokenError())

    const psychologistId = payloadOrError.value.sub
    const psychologistIdOrError = Uuid.create(psychologistId)
    if (psychologistIdOrError.isLeft()) return left(psychologistIdOrError.value)

    const psychologist = await this.psychologistsRepository.findFirst({
      filter: {
        id: psychologistIdOrError.value,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    if (!psychologist) return left(new InvalidRefreshTokenError())
    if (!psychologist.refreshToken) return left(new InvalidRefreshTokenError())

    const { accessToken, refreshToken } =
      await this.authenticationTokensPsychologistService.generate({
        psychologist,
      })

    psychologist.changeRefreshToken(Jwt.create(refreshToken).value as Jwt)

    await this.psychologistsRepository.save(psychologist)

    return right({ accessToken, refreshToken })
  }
}
