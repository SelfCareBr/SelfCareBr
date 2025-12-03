import {
  Controller,
  HttpRequest,
  HttpResponse,
  badRequest,
  ok,
  unprocessableEntity,
} from '@backend/shared/application'
import { Uuid, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import {
  DeletePsychologistUseCaseOutput,
  DeletePsychologistUseCase,
} from '../../../domain/use-cases/delete-psychologist'

type DeletePsychologistControllerError = ValueObjectValueInvalidError

type DeletePsychologistModel =
  | DeletePsychologistControllerError
  | DeletePsychologistUseCaseOutput.Error
  | DeletePsychologistUseCaseOutput.Success

export class DeletePsychologistController implements Controller {
  constructor(private updatePsychologistUseCase: DeletePsychologistUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<DeletePsychologistModel>> {
    const psychologistId = httpRequest?.params?.psychologistId

    const psychologistIdOrError = Uuid.create(psychologistId)

    if (psychologistIdOrError.isLeft()) return unprocessableEntity(psychologistIdOrError.value)

    const result = await this.updatePsychologistUseCase.execute({
      psychologistId: psychologistIdOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
