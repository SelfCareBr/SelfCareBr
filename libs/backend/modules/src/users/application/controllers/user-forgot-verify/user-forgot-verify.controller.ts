import {
  badRequest,
  Controller,
  HttpRequest,
  HttpResponse,
  ok,
  unprocessableEntity,
} from '@backend/shared/application'
import { Cpf, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  UserForgotVerifyUseCaseOutput,
  UserForgotVerifyUseCase,
} from '../../../domain/use-cases/user-forgot-verify'

type UserForgotVerifyModel =
  | ValueObjectValueInvalidError
  | UserForgotVerifyUseCaseOutput.Error
  | UserForgotVerifyUseCaseOutput.Success
export class UserForgotVerifyController implements Controller {
  constructor(private userForgotVerifyUseCase: UserForgotVerifyUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<UserForgotVerifyModel>> {
    const { cpf } = httpRequest.body

    const cpfOrError = Cpf.create(cpf)
    if (cpfOrError.isLeft()) return unprocessableEntity(cpfOrError.value)

    const result = await this.userForgotVerifyUseCase.execute({
      cpf: cpfOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
