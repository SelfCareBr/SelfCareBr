import { Either, JobQueue, QueueProviderInterface, left, right } from '@backend/shared/contracts'
import { AlreadyExistsError, ListOfEntities, NotFoundError } from '@backend/shared/errors'
import { maskAnonymousPhone } from '@backend/shared/helpers'
import { MessageJobType } from '@backend/shared/jobs'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  ConfirmationCodeObjectiveTypes,
  Crp,
  ObjectiveType,
  Phone,
} from '@backend/shared/value-objects'

import {
  PsychologistConfirmationCodesRepositoryInterface,
  PsychologistsRepositoryInterface,
} from '../../contracts/database/repositories'
import { PsychologistConfirmationCode } from '../../entities'
import { ConfirmationCodesPsychologistService } from '../../services'

type Input = {
  crp: Crp
}

export namespace PsychologistForgotVerifyUseCaseOutput {
  export type Error = NotFoundError | AlreadyExistsError
  export type Success = { phone: string }
}

export class PsychologistForgotVerifyUseCase {
  constructor(
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private psychologistConfirmationCodesRepository: PsychologistConfirmationCodesRepositoryInterface,
    private queueProvider: QueueProviderInterface,
    private confirmationCodesPsychologistService: ConfirmationCodesPsychologistService
  ) {}

  async execute(
    input: Input
  ): Promise<
    Either<
      PsychologistForgotVerifyUseCaseOutput.Error,
      PsychologistForgotVerifyUseCaseOutput.Success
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

    await this.sendConfirmationCode(psychologist.props.phone)

    const anonymousPhone = maskAnonymousPhone(psychologist.phone)

    return right({ phone: anonymousPhone })
  }

  private async sendConfirmationCode(phone: Phone): Promise<PsychologistConfirmationCode> {
    const psychologistConfirmationCode = await this.confirmationCodesPsychologistService.create({
      phone,
      objectiveType: ObjectiveType.create(ConfirmationCodeObjectiveTypes.FORGOT_PASSWORD)
        .value as ObjectiveType,
    })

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
    return psychologistConfirmationCode
  }
}
