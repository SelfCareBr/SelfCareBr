import { Either, JobQueue, QueueProviderInterface, left, right } from '@backend/shared/contracts'
import { AlreadyExistsError, ListOfEntities, NotFoundError } from '@backend/shared/errors'
import { maskAnonymousPhone } from '@backend/shared/helpers'
import { MessageJobType } from '@backend/shared/jobs'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  ConfirmationCodeObjectiveTypes,
  Cpf,
  ObjectiveType,
  Phone,
} from '@backend/shared/value-objects'

import {
  UserConfirmationCodesRepositoryInterface,
  UsersRepositoryInterface,
} from '../../contracts/database/repositories'
import { UserConfirmationCode } from '../../entities'
import { ConfirmationCodesUserService } from '../../services'

type Input = {
  cpf: Cpf
}

export namespace UserForgotVerifyUseCaseOutput {
  export type Error = NotFoundError | AlreadyExistsError
  export type Success = { phone: string }
}

export class UserForgotVerifyUseCase {
  constructor(
    private usersRepository: UsersRepositoryInterface,
    private userConfirmationCodesRepository: UserConfirmationCodesRepositoryInterface,
    private queueProvider: QueueProviderInterface,
    private confirmationCodesUserService: ConfirmationCodesUserService
  ) {}

  async execute(
    input: Input
  ): Promise<Either<UserForgotVerifyUseCaseOutput.Error, UserForgotVerifyUseCaseOutput.Success>> {
    const user = await this.usersRepository.findFirst({
      filter: {
        cpf: input.cpf,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!user) return left(new NotFoundError(ListOfEntities.USER))

    await this.sendConfirmationCode(user.props.phone)

    const anonymousPhone = maskAnonymousPhone(user.phone)

    return right({ phone: anonymousPhone })
  }

  private async sendConfirmationCode(phone: Phone): Promise<UserConfirmationCode> {
    const userConfirmationCode = await this.confirmationCodesUserService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

    await this.userConfirmationCodesRepository.create(userConfirmationCode)

    await this.queueProvider.addJob({
      data: {
        to: userConfirmationCode.phone,
        customCode: userConfirmationCode.confirmationCode,
        type: MessageJobType.SMS,
      },
      queue: JobQueue.Message,
      priority: 1,
    })
    return userConfirmationCode
  }
}
