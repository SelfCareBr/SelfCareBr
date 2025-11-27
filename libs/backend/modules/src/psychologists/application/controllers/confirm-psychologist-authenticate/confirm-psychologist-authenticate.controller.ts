import {
  HttpRequest,
  HttpResponse,
  unprocessableEntity,
  badRequest,
  ok,
  Controller,
} from '@backend/shared/application'
import { ConfirmationCode, Crp, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  ConfirmPsychologistAuthenticateUseCaseOutput,
  ConfirmPsychologistAuthenticateUseCase,
} from '../../../domain/use-cases/confirm-psychologist-authenticate'

type ConfirmPsychologistAuthenticateControllerError = ValueObjectValueInvalidError

type ConfirmPsychologistAuthenticateModel =
  | ConfirmPsychologistAuthenticateControllerError
  | ConfirmPsychologistAuthenticateUseCaseOutput.Error
  | ConfirmPsychologistAuthenticateUseCaseOutput.Success
export class ConfirmPsychologistAuthenticateController implements Controller {
  constructor(
    private confirmPsychologistAuthenticateUseCase: ConfirmPsychologistAuthenticateUseCase
  ) {}

  async handle(
    httpRequest: HttpRequest
  ): Promise<HttpResponse<ConfirmPsychologistAuthenticateModel>> {
    const { crp, confirmationCode } = httpRequest.body

    const crpOrError = Crp.create(crp)
    if (crpOrError.isLeft()) return unprocessableEntity(crpOrError.value)

    const confirmationCodeOrError = ConfirmationCode.create(confirmationCode)
    if (confirmationCodeOrError.isLeft()) return unprocessableEntity(confirmationCodeOrError.value)

    const result = await this.confirmPsychologistAuthenticateUseCase.execute({
      crp: crpOrError.value,
      confirmationCode: confirmationCodeOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
