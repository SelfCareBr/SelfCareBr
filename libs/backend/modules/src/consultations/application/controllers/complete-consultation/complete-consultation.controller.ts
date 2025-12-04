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
  CompleteConsultationUseCase,
  CompleteConsultationUseCaseOutput,
} from '../../../domain/use-cases/complete-consultation'

type CompleteConsultationControllerError = ValueObjectValueInvalidError

type CompleteConsultationModel =
  | CompleteConsultationControllerError
  | CompleteConsultationUseCaseOutput.Error
  | CompleteConsultationUseCaseOutput.Success

export class CompleteConsultationController implements Controller {
  constructor(private completeConsultationUseCase: CompleteConsultationUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<CompleteConsultationModel>> {
    const { consultationId } = httpRequest.params ?? {}
    const actorId = httpRequest.user?.id as Uuid

    const consultationIdOrError = Uuid.create(consultationId)
    if (consultationIdOrError.isLeft()) return unprocessableEntity(consultationIdOrError.value)

    const result = await this.completeConsultationUseCase.execute({
      actorId,
      consultationId: consultationIdOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
