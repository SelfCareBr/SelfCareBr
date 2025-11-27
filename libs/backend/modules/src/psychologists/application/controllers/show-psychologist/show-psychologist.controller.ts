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
  ShowPsychologistUseCase,
  ShowPsychologistUseCaseOutput,
} from '../../../domain/use-cases/show-psychologist'

type ShowPsychologistControllerError = ValueObjectValueInvalidError

type ShowPsychologistModel =
  | ShowPsychologistControllerError
  | ShowPsychologistUseCaseOutput.Error
  | ShowPsychologistUseCaseOutput.Success

export class ShowPsychologistController implements Controller {
  constructor(private showPsychologistUseCase: ShowPsychologistUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<ShowPsychologistModel>> {
    const { psychologistId } = httpRequest.params

    const psychologistIdOrError = Uuid.create(psychologistId)

    if (psychologistIdOrError.isLeft()) return unprocessableEntity(psychologistIdOrError.value)

    const result = await this.showPsychologistUseCase.execute({
      id: psychologistIdOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
