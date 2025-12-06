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
  Crp,
  Jwt,
  Phone,
} from '@backend/shared/value-objects'

import { WalletsRepositoryInterface } from '../../../../wallets/domain'
import {
  PsychologistConfirmationCodesRepositoryInterface,
  PsychologistsRepositoryInterface,
} from '../../contracts/database/repositories'
import { PsychologistConfirmationCode } from '../../entities'
import { AuthenticationTokensPsychologistService } from '../../services/authentication-tokens-psychologist'

type Input = {
  crp: Crp
  confirmationCode: ConfirmationCode
}

export namespace ConfirmPsychologistAuthenticateUseCaseOutput {
  export type Error = InvalidCredentialsError | NotFoundError | ExpiredConfirmationCodeError
  export type Success = {
    accessToken: string
    refreshToken: string
    psychologist: {
      id: string
      name: string
      avatar: string | null
      crp: string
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

export class ConfirmPsychologistAuthenticateUseCase {
  constructor(
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private psychologistConfirmationCodesRepository: PsychologistConfirmationCodesRepositoryInterface,
    private storageProvider: StorageProviderInterface,
    private walletsRepository: WalletsRepositoryInterface,
    private authenticationTokensPsychologistService: AuthenticationTokensPsychologistService
  ) {}

  async execute(
    input: Input
  ): Promise<
    Either<
      ConfirmPsychologistAuthenticateUseCaseOutput.Error,
      ConfirmPsychologistAuthenticateUseCaseOutput.Success
    >
  > {
    const psychologist = await this.psychologistsRepository.findFirst({
      filter: {
        crp: input.crp,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!psychologist) return left(new NotFoundError(ListOfEntities.PSYCHOLOGIST))

    const isConfirmationCodeValid = await this.check({
      confirmationCode: input.confirmationCode,
      phone: psychologist.props.phone,
    })
    if (isConfirmationCodeValid.isLeft()) return left(isConfirmationCodeValid.value)

    const wallet = await this.walletsRepository.findById(psychologist.props.walletId)
    if (!wallet) return left(new NotFoundError(ListOfEntities.WALLET))

    let avatarSignedUrl = null
    if (psychologist.props.avatar) {
      const avatarFolder = psychologist.avatarFolder
      const avatarFileName = psychologist.props.avatar

      avatarSignedUrl = await this.storageProvider.read(avatarFileName, avatarFolder)
    }

    const { accessToken, refreshToken } =
      await this.authenticationTokensPsychologistService.generate({
        psychologist,
      })

    psychologist.changeRefreshToken(Jwt.create(refreshToken).value as Jwt)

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
        email: psychologist.email,
        createdAt: psychologist.createdAt.value.toISOString(),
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
  }): Promise<Either<NotFoundError | ExpiredConfirmationCodeError, PsychologistConfirmationCode>> {
    const psychologistConfirmationCode =
      await this.psychologistConfirmationCodesRepository.findUnique({
        confirmationCode: input.confirmationCode,
        phone: input.phone,
      })

    if (!psychologistConfirmationCode)
      return left(new NotFoundError(ListOfEntities.PSYCHOLOGIST_CONFIRMATION_CODE))

    if (psychologistConfirmationCode.isExpired) return left(new ExpiredConfirmationCodeError())

    await this.invalidateOldConfirmationCodes(input.phone)

    return right(psychologistConfirmationCode)
  }

  private async invalidateOldConfirmationCodes(phone: Phone) {
    await this.psychologistConfirmationCodesRepository.deleteManyBy({
      phone: phone,
    })
  }
}
