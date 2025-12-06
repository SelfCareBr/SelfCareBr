import { Either, left, right } from '@backend/shared/contracts'
import {
  ExpiredConfirmationCodeError,
  InvalidCredentialsError,
  ListOfEntities,
  NotFoundError,
} from '@backend/shared/errors'
import { StorageProviderInterface } from '@backend/shared/providers'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  ConfirmationCode,
  Cpf,
  Jwt,
  Phone,
} from '@backend/shared/value-objects'

import { WalletsRepositoryInterface } from '../../../../wallets/domain'
import {
  UserConfirmationCodesRepositoryInterface,
  UsersRepositoryInterface,
} from '../../contracts/database/repositories'
import { UserConfirmationCode } from '../../entities'
import { AuthenticationTokensUserService } from '../../services/authentication-tokens-user'

type Input = {
  cpf: Cpf
  confirmationCode: ConfirmationCode
}

export namespace ConfirmUserAuthenticateUseCaseOutput {
  export type Error = InvalidCredentialsError | NotFoundError | ExpiredConfirmationCodeError
  export type Success = {
    accessToken: string
    refreshToken: string
    user: {
      id: string
      name: string
      avatar: string | null
      cpf: string
      phone: string
      email: string | null
      createdAt: string
      wallet: {
        id: string
        balance: number
      }
    }
  }
}

export class ConfirmUserAuthenticateUseCase {
  constructor(
    private usersRepository: UsersRepositoryInterface,
    private userConfirmationCodesRepository: UserConfirmationCodesRepositoryInterface,
    private storageProvider: StorageProviderInterface,
    private walletsRepository: WalletsRepositoryInterface,
    private authenticationTokensUserService: AuthenticationTokensUserService
  ) {}

  async execute(
    input: Input
  ): Promise<
    Either<ConfirmUserAuthenticateUseCaseOutput.Error, ConfirmUserAuthenticateUseCaseOutput.Success>
  > {
    const user = await this.usersRepository.findFirst({
      filter: {
        cpf: input.cpf,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!user) return left(new NotFoundError(ListOfEntities.USER))

    const isConfirmationCodeValid = await this.check({
      confirmationCode: input.confirmationCode,
      phone: user.props.phone,
    })
    if (isConfirmationCodeValid.isLeft()) return left(isConfirmationCodeValid.value)

    const wallet = await this.walletsRepository.findById(user.props.walletId)
    if (!wallet) return left(new NotFoundError(ListOfEntities.WALLET))

    let avatarSignedUrl = null
    if (user.props.avatar) {
      const avatarFolder = user.avatarFolder
      const avatarFileName = user.props.avatar

      avatarSignedUrl = await this.storageProvider.read(avatarFileName, avatarFolder)
    }

    const { accessToken, refreshToken } = await this.authenticationTokensUserService.generate({
      user,
    })

    user.changeRefreshToken(Jwt.create(refreshToken).value as Jwt)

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
        email: user.email,
        createdAt: user.createdAt.value.toISOString(),
        wallet: {
          id: wallet.id.value,
          balance: wallet.balance,
        },
      },
    })
  }

  public async check(input: {
    confirmationCode: ConfirmationCode
    phone: Phone
  }): Promise<Either<NotFoundError | ExpiredConfirmationCodeError, UserConfirmationCode>> {
    const userConfirmationCode = await this.userConfirmationCodesRepository.findUnique({
      confirmationCode: input.confirmationCode,
      phone: input.phone,
    })

    if (!userConfirmationCode) return left(new NotFoundError(ListOfEntities.USER_CONFIRMATION_CODE))

    if (userConfirmationCode.isExpired) return left(new ExpiredConfirmationCodeError())

    await this.invalidateOldConfirmationCodes(input.phone)

    return right(userConfirmationCode)
  }

  private async invalidateOldConfirmationCodes(phone: Phone) {
    await this.userConfirmationCodesRepository.deleteManyBy({
      phone: phone,
    })
  }
}
