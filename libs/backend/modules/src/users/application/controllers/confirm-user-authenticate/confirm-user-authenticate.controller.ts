import {
  HttpRequest,
  HttpResponse,
  unprocessableEntity,
  badRequest,
  ok,
  Controller,
} from '@backend/shared/application'
import { ConfirmationCode, Cpf, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  ConfirmUserAuthenticateUseCaseOutput,
  ConfirmUserAuthenticateUseCase,
} from '../../../domain/use-cases/confirm-user-authenticate'

type ConfirmUserAuthenticateControllerError = ValueObjectValueInvalidError

type ConfirmUserAuthenticateModel =
  | ConfirmUserAuthenticateControllerError
  | ConfirmUserAuthenticateUseCaseOutput.Error
  | ConfirmUserAuthenticateUseCaseOutput.Success
export class ConfirmUserAuthenticateController implements Controller {
  constructor(private confirmUserAuthenticateUseCase: ConfirmUserAuthenticateUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<ConfirmUserAuthenticateModel>> {
    const { cpf, confirmationCode } = httpRequest.body

    const cpfOrError = Cpf.create(cpf)
    if (cpfOrError.isLeft()) return unprocessableEntity(cpfOrError.value)

    const confirmationCodeOrError = ConfirmationCode.create(confirmationCode)
    if (confirmationCodeOrError.isLeft()) return unprocessableEntity(confirmationCodeOrError.value)

    const result = await this.confirmUserAuthenticateUseCase.execute({
      cpf: cpfOrError.value,
      confirmationCode: confirmationCodeOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
