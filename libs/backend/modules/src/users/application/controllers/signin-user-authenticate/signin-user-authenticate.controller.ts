import {
  HttpRequest,
  HttpResponse,
  unprocessableEntity,
  unauthorized,
  ok,
  Controller,
} from '@backend/shared/application'
import { InvalidCredentialsError } from '@backend/shared/errors'
import { Cpf, Password, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  SigninUserAuthenticateUseCaseOutput,
  SigninUserAuthenticateUseCase,
} from '../../../domain/use-cases/signin-user-authenticate'

type SigninUserAuthenticateControllerError = InvalidCredentialsError | ValueObjectValueInvalidError

type SigninUserAuthenticateModel =
  | SigninUserAuthenticateControllerError
  | SigninUserAuthenticateUseCaseOutput.Error
  | SigninUserAuthenticateUseCaseOutput.Success

export class SigninUserAuthenticateController implements Controller {
  constructor(private signinUserAuthenticateUseCase: SigninUserAuthenticateUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<SigninUserAuthenticateModel>> {
    const { cpf, password } = httpRequest.body

    const cpfOrError = Cpf.create(cpf)
    if (cpfOrError.isLeft()) return unprocessableEntity(new InvalidCredentialsError())

    const passwordOrError = Password.create(password)
    if (passwordOrError.isLeft()) return unprocessableEntity(new InvalidCredentialsError())

    const result = await this.signinUserAuthenticateUseCase.execute({
      cpf: cpfOrError.value,
      password: passwordOrError.value,
    })

    if (result.isLeft()) return unauthorized(result.value)

    return ok(result.value)
  }
}
