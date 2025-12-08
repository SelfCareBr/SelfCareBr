import { appConfig } from '@backend/shared/config'
import { Either, left, right } from '@backend/shared/contracts'
import {
  ListOfEntities,
  NotFoundError,
  InvalidJwtTokenError,
  ExpiredJwtTokenError,
} from '@backend/shared/errors'
import {
  JwtProviderInterface,
  StorageProviderInterface,
  HashProviderInterface,
} from '@backend/shared/providers'
import {
  Uuid,
  Jwt,
  Password,
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'
import { AuthenticationTokensPsychologistService } from '../../services/authentication-tokens-psychologist'

type ValidatedInput = {
  forgotToken: Jwt
  newPassword: Password
}

export namespace ForgotPsychologistPasswordUseCaseOutput {
  export type Error =
    | NotFoundError
    | InvalidJwtTokenError
    | ExpiredJwtTokenError
    | ValueObjectValueInvalidError

  export type Success = {
    accessToken: string
    refreshToken: string
    psychologist: {
      id: string
      name: string
      avatar: string | null
      crp: string
      phone: string
    }
  }
}

export class ForgotPsychologistPasswordUseCase {
  constructor(
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private jwtProvider: JwtProviderInterface,
    private hashProvider: HashProviderInterface,
    private storageProvider: StorageProviderInterface,
    private authenticationTokensPsychologistService: AuthenticationTokensPsychologistService
  ) {}

  async execute(
    input: ValidatedInput
  ): Promise<
    Either<
      ForgotPsychologistPasswordUseCaseOutput.Error,
      ForgotPsychologistPasswordUseCaseOutput.Success
    >
  > {
    const tokenPayloadOrError = this.jwtProvider.verify(
      input.forgotToken.value,
      appConfig.jwt.psychologist.forgotToken.secret
    )
    if (tokenPayloadOrError.isLeft()) return left(tokenPayloadOrError.value)

    const psychologistIdOrError = Uuid.create(tokenPayloadOrError.value.sub)
    if (psychologistIdOrError.isLeft()) return left(psychologistIdOrError.value)

    const psychologist = await this.psychologistsRepository.findFirst({
      filter: {
        id: psychologistIdOrError.value,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!psychologist) return left(new NotFoundError(ListOfEntities.PSYCHOLOGIST))

    const hashedNewPassword = Password.create(
      await this.hashProvider.generateHash(input.newPassword.value)
    ).value as Password

    psychologist.updatePassword(hashedNewPassword)

    const { accessToken, refreshToken } =
      await this.authenticationTokensPsychologistService.generate({
        psychologist,
      })

    psychologist.changeRefreshToken(Jwt.create(refreshToken).value as Jwt)

    let avatarSignedUrl = null
    if (psychologist.props.avatar) {
      const avatarFolder = psychologist.avatarFolder
      const avatarFileName = psychologist.props.avatar

      avatarSignedUrl = await this.storageProvider.read(avatarFileName, avatarFolder)
    }

    await this.psychologistsRepository.save(psychologist)

    return right({
      accessToken,
      refreshToken,
      psychologist: {
        id: psychologist.id.value,
        name: psychologist.name,
        avatar: avatarSignedUrl,
        crp: psychologist.crp,
        phone: psychologist.phone,
        createdAt: psychologist.createdAt.value.toISOString(),
      },
    })
  }
}
