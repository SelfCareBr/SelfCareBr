import { appConfig } from '@backend/shared/config'
import { Either, left, right } from '@backend/shared/contracts'
import { AlreadyExistsError, ListOfEntities, NotFoundError } from '@backend/shared/errors'
import { JwtProviderInterface } from '@backend/shared/providers'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  ConfirmationCode,
  Cpf,
} from '@backend/shared/value-objects'

import { UsersRepositoryInterface } from '../../contracts/database/repositories'
import {
  ConfirmationCodesUserService,
  IsValidOutputError as ConfirmationCodeServiceError,
} from '../../services/confirmation-codes-user'

type Input = {
  cpf: Cpf
  confirmationCode: ConfirmationCode
}

export namespace UserForgotConfirmUseCaseOutput {
  export type Error = ConfirmationCodeServiceError | AlreadyExistsError
  export type Success = string
}

export class UserForgotConfirmUseCase {
  constructor(
    private usersRepository: UsersRepositoryInterface,
    private jwtProvider: JwtProviderInterface,
    private confirmationCodesUserService: ConfirmationCodesUserService
  ) {}

  async execute(
    input: Input
  ): Promise<Either<UserForgotConfirmUseCaseOutput.Error, UserForgotConfirmUseCaseOutput.Success>> {
    const user = await this.usersRepository.findFirst({
      filter: {
        cpf: input.cpf,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!user) return left(new NotFoundError(ListOfEntities.USER))

    const isConfirmationCodeValid = await this.confirmationCodesUserService.check({
      confirmationCode: input.confirmationCode,
      phone: user.props.phone,
    })
    if (isConfirmationCodeValid.isLeft()) return left(isConfirmationCodeValid.value)

    const forgotToken = this.jwtProvider.create(
      {
        subject: user.id.value,
        expiresIn: appConfig.jwt.user.forgotToken.expiresIn,
      },
      appConfig.jwt.user.forgotToken.secret
    )

    return right(forgotToken)
  }
}
