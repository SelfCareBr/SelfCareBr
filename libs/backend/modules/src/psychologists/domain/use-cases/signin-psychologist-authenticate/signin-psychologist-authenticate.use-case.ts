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
  Crp,
  ExpiresAt,
  ObjectiveType,
  Password,
  Phone,
} from '@backend/shared/value-objects'

import {
  PsychologistConfirmationCodesRepositoryInterface,
  PsychologistsRepositoryInterface,
} from '../../contracts/database/repositories'
import { PsychologistConfirmationCode } from '../../entities'

type Input = {
  crp: Crp
  password: Password
}

export namespace SigninPsychologistAuthenticateUseCaseOutput {
  export type Error = InvalidCredentialsError
  export type Success = {
    id: string
    phone: string
  }
}

export class SigninPsychologistAuthenticateUseCase {
  constructor(
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private psychologistConfirmationCodesRepository: PsychologistConfirmationCodesRepositoryInterface,
    private hashProvider: HashProviderInterface,
    private queueProvider: QueueProviderInterface
  ) {}

  async execute(
    input: Input
  ): Promise<
    Either<
      SigninPsychologistAuthenticateUseCaseOutput.Error,
      SigninPsychologistAuthenticateUseCaseOutput.Success
    >
  > {
    const psychologist = await this.psychologistsRepository.findFirst({
      filter: {
        crp: input.crp,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    if (!psychologist) {
      await this.preventTimingAttack(input.password.value)
      return left(new InvalidCredentialsError())
    }

    const isTheSamePassword = await this.hashProvider.compareHash(
      input.password.value,
      psychologist.password
    )
    if (!isTheSamePassword) return left(new InvalidCredentialsError())

    const psychologistConfirmationCode = await this.createConfirmationCode(psychologist.props.phone)
    await this.psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    await this.queueProvider.addJob({
      data: {
        to: psychologistConfirmationCode.phone,
        customCode: psychologistConfirmationCode.confirmationCode,
        type: MessageJobType.SMS,
      },
      queue: JobQueue.Message,
      priority: 1,
    })

    const anonymousPhone = maskAnonymousPhone(psychologist.phone)

    return right({
      id: psychologist.id.value,
      phone: anonymousPhone,
    })
  }

  private async preventTimingAttack(clientPassword: string) {
    const invalidHash = '$2a$12$mp6UQOguhYd742lU4kcV8.zAnu0O1LqNsiU.GEuU1b/hbVAo8F55u'
    await this.hashProvider.compareHash(clientPassword, invalidHash)
  }

  private async createConfirmationCode(phone: Phone): Promise<PsychologistConfirmationCode> {
    await this.invalidateOldConfirmationCodes(phone)

    const expiresAt = new Date()
    expiresAt.setUTCMinutes(expiresAt.getUTCMinutes() + 3)

    const confirmationCodeProps = ConfirmationCode.create(ConfirmationCode.generateRandomCode())
      .value as ConfirmationCode
    const expiresAtProps = ExpiresAt.create(expiresAt).value as ExpiresAt

    const psychologistConfirmationCode = PsychologistConfirmationCode.create({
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

    return psychologistConfirmationCode
  }

  private async invalidateOldConfirmationCodes(phone: Phone) {
    await this.psychologistConfirmationCodesRepository.deleteManyBy({
      phone: phone,
    })
  }
}
