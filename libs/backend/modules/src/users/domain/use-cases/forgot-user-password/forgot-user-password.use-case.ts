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

import { UsersRepositoryInterface } from '../../contracts/database/repositories'
import { User } from '../../entities'
import { AuthenticationTokensUserService } from '../../services/authentication-tokens-user'

type ValidatedInput = {
  forgotToken: Jwt
  newPassword: Password
}

export namespace ForgotUserPasswordUseCaseOutput {
  export type Error =
    | NotFoundError
    | InvalidJwtTokenError
    | ExpiredJwtTokenError
    | ValueObjectValueInvalidError

  export type Success = {
    accessToken: string
    refreshToken: string
    user: {
      id: string
      name: string
      avatar: string | null
      cpf: string
      phone: string
    }
  }
}

export class ForgotUserPasswordUseCase {
  constructor(
    private usersRepository: UsersRepositoryInterface,
    private jwtProvider: JwtProviderInterface,
    private hashProvider: HashProviderInterface,
    private storageProvider: StorageProviderInterface,
    private authenticationTokensUserService: AuthenticationTokensUserService
  ) {}

  async execute(
    input: ValidatedInput
  ): Promise<
    Either<ForgotUserPasswordUseCaseOutput.Error, ForgotUserPasswordUseCaseOutput.Success>
  > {
    const tokenPayloadOrError = this.jwtProvider.verify(
      input.forgotToken.value,
      appConfig.jwt.user.forgotToken.secret
    )
    if (tokenPayloadOrError.isLeft()) return left(tokenPayloadOrError.value)

    const userIdOrError = Uuid.create(tokenPayloadOrError.value.sub)
    if (userIdOrError.isLeft()) return left(userIdOrError.value)

    const user = await this.usersRepository.findFirst({
      filter: {
        id: userIdOrError.value,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!user) return left(new NotFoundError(ListOfEntities.USER))

    const hashedNewPassword = Password.create(
      await this.hashProvider.generateHash(input.newPassword.value)
    ).value as Password

    user.updatePassword(hashedNewPassword)

    const { accessToken, refreshToken } = await this.authenticationTokensUserService.generate({
      user,
    })

    user.changeRefreshToken(Jwt.create(refreshToken).value as Jwt)

    let avatarSignedUrl = null
    if (user.props.avatar) {
      const avatarFolder = user.avatarFolder
      const avatarFileName = user.props.avatar

      avatarSignedUrl = await this.storageProvider.read(avatarFileName, avatarFolder)
    }

    let createdByUserOrNull = null
    if (user.props.createdByUserId) {
      const creator = (await this.usersRepository.findFirst({
        filter: {
          id: user.props.createdByUserId,
        },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })) as User

      createdByUserOrNull = {
        id: creator.id.value,
        name: creator.name,
      }
    }

    await this.usersRepository.save(user)

    return right({
      accessToken,
      refreshToken,
      user: {
        id: user.id.value,
        name: user.name,
        avatar: avatarSignedUrl,
        cpf: user.cpf,
        phone: user.phone,
        createdAt: user.createdAt.value.toISOString(),
        createdByUser: createdByUserOrNull,
      },
    })
  }
}
