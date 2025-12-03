import {
  HttpRequest,
  HttpResponse,
  unprocessableEntity,
  unauthorized,
  ok,
  Controller,
} from '@backend/shared/application'
import { InvalidCredentialsError } from '@backend/shared/errors'
import { Crp, Password, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  SigninPsychologistAuthenticateUseCaseOutput,
  SigninPsychologistAuthenticateUseCase,
} from '../../../domain/use-cases/signin-psychologist-authenticate'

type SigninPsychologistAuthenticateControllerError =
  | InvalidCredentialsError
  | ValueObjectValueInvalidError

type SigninPsychologistAuthenticateModel =
  | SigninPsychologistAuthenticateControllerError
  | SigninPsychologistAuthenticateUseCaseOutput.Error
  | SigninPsychologistAuthenticateUseCaseOutput.Success

export class SigninPsychologistAuthenticateController implements Controller {
  constructor(
    private signinPsychologistAuthenticateUseCase: SigninPsychologistAuthenticateUseCase
  ) {}

  async handle(
    httpRequest: HttpRequest
  ): Promise<HttpResponse<SigninPsychologistAuthenticateModel>> {
    const { crp, password } = httpRequest.body

    const crpOrError = Crp.create(crp)
    if (crpOrError.isLeft()) return unprocessableEntity(new InvalidCredentialsError())

    const passwordOrError = Password.create(password)
    if (passwordOrError.isLeft()) return unprocessableEntity(new InvalidCredentialsError())

    const result = await this.signinPsychologistAuthenticateUseCase.execute({
      crp: crpOrError.value,
      password: passwordOrError.value,
    })

    if (result.isLeft()) return unauthorized(result.value)

    return ok(result.value)
  }
}
