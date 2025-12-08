import { appConfig } from '@backend/shared/config'
import { Either, left, right } from '@backend/shared/contracts'
import { AlreadyExistsError, ListOfEntities, NotFoundError } from '@backend/shared/errors'
import { JwtProviderInterface } from '@backend/shared/providers'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  ConfirmationCode,
  Crp,
} from '@backend/shared/value-objects'

import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'
import {
  ConfirmationCodesPsychologistService,
  IsValidOutputError as ConfirmationCodeServiceError,
} from '../../services/confirmation-codes-psychologist'

type Input = {
  crp: Crp
  confirmationCode: ConfirmationCode
}

export namespace PsychologistForgotConfirmUseCaseOutput {
  export type Error = ConfirmationCodeServiceError | AlreadyExistsError
  export type Success = string
}

export class PsychologistForgotConfirmUseCase {
  constructor(
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private jwtProvider: JwtProviderInterface,
    private confirmationCodesPsychologistService: ConfirmationCodesPsychologistService
  ) {}

  async execute(
    input: Input
  ): Promise<
    Either<
      PsychologistForgotConfirmUseCaseOutput.Error,
      PsychologistForgotConfirmUseCaseOutput.Success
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

    const isConfirmationCodeValid = await this.confirmationCodesPsychologistService.check({
      confirmationCode: input.confirmationCode,
      phone: psychologist.props.phone,
    })
    if (isConfirmationCodeValid.isLeft()) return left(isConfirmationCodeValid.value)

    const forgotToken = this.jwtProvider.create(
      {
        subject: psychologist.id.value,
        expiresIn: appConfig.jwt.psychologist.forgotToken.expiresIn,
      },
      appConfig.jwt.psychologist.forgotToken.secret
    )

    return right(forgotToken)
  }
}
