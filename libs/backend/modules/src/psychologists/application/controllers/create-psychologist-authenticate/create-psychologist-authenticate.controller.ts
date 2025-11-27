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
  CreatePsychologistAuthenticateUseCaseOutput,
  CreatePsychologistAuthenticateUseCase,
} from '../../../domain/use-cases/create-psychologist-authenticate'

type CreatePsychologistAuthenticateControllerError =
  | InvalidCredentialsError
  | ValueObjectValueInvalidError

type CreatePsychologistAuthenticateModel =
  | CreatePsychologistAuthenticateControllerError
  | CreatePsychologistAuthenticateUseCaseOutput.Error
  | CreatePsychologistAuthenticateUseCaseOutput.Success

export class CreatePsychologistAuthenticateController implements Controller {
  constructor(
    private createPsychologistAuthenticateUseCase: CreatePsychologistAuthenticateUseCase
  ) {}

  async handle(
    httpRequest: HttpRequest
  ): Promise<HttpResponse<CreatePsychologistAuthenticateModel>> {
    const { crp, password } = httpRequest.body

    const crpOrError = Crp.create(crp)
    if (crpOrError.isLeft()) return unprocessableEntity(new InvalidCredentialsError())

    const passwordOrError = Password.create(password)
    if (passwordOrError.isLeft()) return unprocessableEntity(new InvalidCredentialsError())

    const result = await this.createPsychologistAuthenticateUseCase.execute({
      crp: crpOrError.value,
      password: passwordOrError.value,
    })

    if (result.isLeft()) return unauthorized(result.value)

    return ok(result.value)
  }
}
