import {
  Controller,
  HttpRequest,
  HttpResponse,
  badRequest,
  ok,
  unprocessableEntity,
} from '@backend/shared/application'
import { Uuid, Password, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  UpdatePsychologistProfilePasswordUseCaseOutput,
  UpdatePsychologistProfilePasswordUseCase,
} from '../../../domain/use-cases/update-psychologist-profile-password'

type UpdatePsychologistProfilePasswordControllerError = ValueObjectValueInvalidError

type UpdatePsychologistProfilePasswordModel =
  | UpdatePsychologistProfilePasswordControllerError
  | UpdatePsychologistProfilePasswordUseCaseOutput.Error
  | UpdatePsychologistProfilePasswordUseCaseOutput.Success

export class UpdatePsychologistProfilePasswordController implements Controller {
  constructor(
    private updatePsychologistProfilePasswordUseCase: UpdatePsychologistProfilePasswordUseCase
  ) {}

  async handle(
    httpRequest: HttpRequest
  ): Promise<HttpResponse<UpdatePsychologistProfilePasswordModel>> {
    const psychologistId = httpRequest.user?.id as Uuid
    const { password } = httpRequest.body

    const passwordOrError = Password.create(password)
    if (passwordOrError.isLeft()) return unprocessableEntity(passwordOrError.value)

    const result = await this.updatePsychologistProfilePasswordUseCase.execute({
      psychologistId,
      password: passwordOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
