import {
  HttpRequest,
  HttpResponse,
  unprocessableEntity,
  ok,
  Controller,
  badRequest,
} from '@backend/shared/application'
import { InvalidCredentialsError } from '@backend/shared/errors'
import { Jwt, Password, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  ForgotPsychologistPasswordUseCaseOutput,
  ForgotPsychologistPasswordUseCase,
} from '../../../domain/use-cases/forgot-psychologist-password'

type ForgotPsychologistPasswordControllerError =
  | InvalidCredentialsError
  | ValueObjectValueInvalidError

type ForgotPsychologistPasswordModel =
  | ForgotPsychologistPasswordControllerError
  | ForgotPsychologistPasswordUseCaseOutput.Error
  | ForgotPsychologistPasswordUseCaseOutput.Success

export class ForgotPsychologistPasswordController implements Controller {
  constructor(private forgotPsychologistPasswordUseCase: ForgotPsychologistPasswordUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<ForgotPsychologistPasswordModel>> {
    const { forgotToken, newPassword } = httpRequest.body

    const forgotTokenOrError = Jwt.create(forgotToken)
    const newPasswordOrError = Password.create(newPassword)

    if (forgotTokenOrError.isLeft()) return unprocessableEntity(forgotTokenOrError.value)
    if (newPasswordOrError.isLeft()) return unprocessableEntity(newPasswordOrError.value)

    const result = await this.forgotPsychologistPasswordUseCase.execute({
      forgotToken: forgotTokenOrError.value,
      newPassword: newPasswordOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
