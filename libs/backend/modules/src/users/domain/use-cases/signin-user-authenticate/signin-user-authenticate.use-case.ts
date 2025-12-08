import { Either, JobQueue, left, QueueProviderInterface, right } from '@backend/shared/contracts'
import { InvalidCredentialsError } from '@backend/shared/errors'
import { maskAnonymousPhone } from '@backend/shared/helpers'
import { MessageJobType } from '@backend/shared/jobs'
import { HashProviderInterface } from '@backend/shared/providers'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  ConfirmationCode,
  ConfirmationCodeObjectiveTypes,
  Cpf,
  ExpiresAt,
  ObjectiveType,
  Password,
  Phone,
} from '@backend/shared/value-objects'

import {
  UserConfirmationCodesRepositoryInterface,
  UsersRepositoryInterface,
} from '../../contracts/database/repositories'
import { UserConfirmationCode } from '../../entities'

type Input = {
  cpf: Cpf
  password: Password
}

export namespace SigninUserAuthenticateUseCaseOutput {
  export type Error = InvalidCredentialsError
  export type Success = {
    id: string
    phone: string
  }
}

export class SigninUserAuthenticateUseCase {
  constructor(
    private usersRepository: UsersRepositoryInterface,
    private userConfirmationCodesRepository: UserConfirmationCodesRepositoryInterface,
    private hashProvider: HashProviderInterface,
    private queueProvider: QueueProviderInterface
  ) {}

  async execute(
    input: Input
  ): Promise<
    Either<SigninUserAuthenticateUseCaseOutput.Error, SigninUserAuthenticateUseCaseOutput.Success>
  > {
    const user = await this.usersRepository.findFirst({
      filter: {
        cpf: input.cpf,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    if (!user) {
      await this.preventTimingAttack(input.password.value)
      return left(new InvalidCredentialsError())
    }

    const isTheSamePassword = await this.hashProvider.compareHash(
      input.password.value,
      user.password
    )
    if (!isTheSamePassword) return left(new InvalidCredentialsError())

    const userConfirmationCode = await this.createConfirmationCode(user.props.phone)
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

    const anonymousPhone = maskAnonymousPhone(user.phone)

    return right({
      id: user.id.value,
      phone: anonymousPhone,
    })
  }

  private async preventTimingAttack(clientPassword: string) {
    const invalidHash = '$2a$12$mp6UQOguhYd742lU4kcV8.zAnu0O1LqNsiU.GEuU1b/hbVAo8F55u'
    await this.hashProvider.compareHash(clientPassword, invalidHash)
  }

  private async createConfirmationCode(phone: Phone): Promise<UserConfirmationCode> {
    await this.invalidateOldConfirmationCodes(phone)

    const expiresAt = new Date()
    expiresAt.setUTCMinutes(expiresAt.getUTCMinutes() + 3)

    const confirmationCodeProps = ConfirmationCode.create(ConfirmationCode.generateRandomCode())
      .value as ConfirmationCode
    const expiresAtProps = ExpiresAt.create(expiresAt).value as ExpiresAt

    const userConfirmationCode = UserConfirmationCode.create({
      props: {
        phone: phone,
        confirmationCode: confirmationCodeProps,
        expiresAt: expiresAtProps,
        objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.SIGNIN)
          .value as ObjectiveType,
      },
      id: null,
      createdAt: null,
      updatedAt: null,
    })

    return userConfirmationCode
  }

  private async invalidateOldConfirmationCodes(phone: Phone) {
    await this.userConfirmationCodesRepository.deleteManyBy({
      phone: phone,
    })
  }
}
