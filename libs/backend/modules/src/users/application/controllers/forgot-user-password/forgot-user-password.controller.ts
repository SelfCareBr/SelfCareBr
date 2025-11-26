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
  ForgotUserPasswordUseCaseOutput,
  ForgotUserPasswordUseCase,
} from '../../../domain/use-cases/forgot-user-password'

type ForgotUserPasswordControllerError = InvalidCredentialsError | ValueObjectValueInvalidError

type ForgotUserPasswordModel =
  | ForgotUserPasswordControllerError
  | ForgotUserPasswordUseCaseOutput.Error
  | ForgotUserPasswordUseCaseOutput.Success

export class ForgotUserPasswordController implements Controller {
  constructor(private forgotUserPasswordUseCase: ForgotUserPasswordUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<ForgotUserPasswordModel>> {
    const { forgotToken, newPassword } = httpRequest.body

    const forgotTokenOrError = Jwt.create(forgotToken)
    const newPasswordOrError = Password.create(newPassword)

    if (forgotTokenOrError.isLeft()) return unprocessableEntity(forgotTokenOrError.value)
    if (newPasswordOrError.isLeft()) return unprocessableEntity(newPasswordOrError.value)

    const result = await this.forgotUserPasswordUseCase.execute({
      forgotToken: forgotTokenOrError.value,
      newPassword: newPasswordOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
