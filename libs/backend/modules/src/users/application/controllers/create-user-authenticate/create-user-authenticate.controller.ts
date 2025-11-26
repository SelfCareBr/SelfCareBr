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
  CreateUserAuthenticateUseCaseOutput,
  CreateUserAuthenticateUseCase,
} from '../../../domain/use-cases/create-user-authenticate'

type CreateUserAuthenticateControllerError = InvalidCredentialsError | ValueObjectValueInvalidError

type CreateUserAuthenticateModel =
  | CreateUserAuthenticateControllerError
  | CreateUserAuthenticateUseCaseOutput.Error
  | CreateUserAuthenticateUseCaseOutput.Success

export class CreateUserAuthenticateController implements Controller {
  constructor(private createUserAuthenticateUseCase: CreateUserAuthenticateUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<CreateUserAuthenticateModel>> {
    const { cpf, password } = httpRequest.body

    const cpfOrError = Cpf.create(cpf)
    if (cpfOrError.isLeft()) return unprocessableEntity(new InvalidCredentialsError())

    const passwordOrError = Password.create(password)
    if (passwordOrError.isLeft()) return unprocessableEntity(new InvalidCredentialsError())

    const result = await this.createUserAuthenticateUseCase.execute({
      cpf: cpfOrError.value,
      password: passwordOrError.value,
    })

    if (result.isLeft()) return unauthorized(result.value)

    return ok(result.value)
  }
}
