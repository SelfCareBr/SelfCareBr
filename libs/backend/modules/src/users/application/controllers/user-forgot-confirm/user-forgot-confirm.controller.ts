import {
  badRequest,
  Controller,
  HttpRequest,
  HttpResponse,
  ok,
  unprocessableEntity,
} from '@backend/shared/application'
import { ConfirmationCode, Cpf, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  UserForgotConfirmUseCase,
  UserForgotConfirmUseCaseOutput,
} from '../../../domain/use-cases/user-forgot-confirm'

type UserForgotConfirmModel =
  | ValueObjectValueInvalidError
  | UserForgotConfirmUseCaseOutput.Error
  | UserForgotConfirmUseCaseOutput.Success
export class UserForgotConfirmController implements Controller {
  constructor(private userForgotConfirmUseCase: UserForgotConfirmUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<UserForgotConfirmModel>> {
    const { cpf, confirmationCode } = httpRequest.body

    const confirmationCodeOrError = ConfirmationCode.create(confirmationCode)
    if (confirmationCodeOrError.isLeft()) return unprocessableEntity(confirmationCodeOrError.value)

    const cpfOrError = Cpf.create(cpf)
    if (cpfOrError.isLeft()) return unprocessableEntity(cpfOrError.value)

    const result = await this.userForgotConfirmUseCase.execute({
      cpf: cpfOrError.value,
      confirmationCode: confirmationCodeOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
