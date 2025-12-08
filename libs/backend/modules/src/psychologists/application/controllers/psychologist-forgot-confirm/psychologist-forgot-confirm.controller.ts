import {
  badRequest,
  Controller,
  HttpRequest,
  HttpResponse,
  ok,
  unprocessableEntity,
} from '@backend/shared/application'
import { ConfirmationCode, Crp, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  PsychologistForgotConfirmUseCase,
  PsychologistForgotConfirmUseCaseOutput,
} from '../../../domain/use-cases/psychologist-forgot-confirm'

type PsychologistForgotConfirmModel =
  | ValueObjectValueInvalidError
  | PsychologistForgotConfirmUseCaseOutput.Error
  | PsychologistForgotConfirmUseCaseOutput.Success
export class PsychologistForgotConfirmController implements Controller {
  constructor(private psychologistForgotConfirmUseCase: PsychologistForgotConfirmUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<PsychologistForgotConfirmModel>> {
    const { crp, confirmationCode } = httpRequest.body

    const confirmationCodeOrError = ConfirmationCode.create(confirmationCode)
    if (confirmationCodeOrError.isLeft()) return unprocessableEntity(confirmationCodeOrError.value)

    const crpOrError = Crp.create(crp)
    if (crpOrError.isLeft()) return unprocessableEntity(crpOrError.value)

    const result = await this.psychologistForgotConfirmUseCase.execute({
      crp: crpOrError.value,
      confirmationCode: confirmationCodeOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
