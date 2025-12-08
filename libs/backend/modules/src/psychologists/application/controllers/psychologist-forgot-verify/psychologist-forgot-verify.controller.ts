import {
  badRequest,
  Controller,
  HttpRequest,
  HttpResponse,
  ok,
  unprocessableEntity,
} from '@backend/shared/application'
import { Crp, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  PsychologistForgotVerifyUseCaseOutput,
  PsychologistForgotVerifyUseCase,
} from '../../../domain/use-cases/psychologist-forgot-verify'

type PsychologistForgotVerifyModel =
  | ValueObjectValueInvalidError
  | PsychologistForgotVerifyUseCaseOutput.Error
  | PsychologistForgotVerifyUseCaseOutput.Success
export class PsychologistForgotVerifyController implements Controller {
  constructor(private psychologistForgotVerifyUseCase: PsychologistForgotVerifyUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<PsychologistForgotVerifyModel>> {
    const { crp } = httpRequest.body

    const crpOrError = Crp.create(crp)
    if (crpOrError.isLeft()) return unprocessableEntity(crpOrError.value)

    const result = await this.psychologistForgotVerifyUseCase.execute({
      crp: crpOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
