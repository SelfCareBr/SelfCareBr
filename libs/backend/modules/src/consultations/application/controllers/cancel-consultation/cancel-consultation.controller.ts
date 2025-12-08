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
  CancelConsultationUseCase,
  CancelConsultationUseCaseOutput,
} from '../../../domain/use-cases/cancel-consultation'

type CancelConsultationControllerError = ValueObjectValueInvalidError

type CancelConsultationModel =
  | CancelConsultationControllerError
  | CancelConsultationUseCaseOutput.Error
  | CancelConsultationUseCaseOutput.Success

export class CancelConsultationController implements Controller {
  constructor(private cancelConsultationUseCase: CancelConsultationUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<CancelConsultationModel>> {
    const { consultationId } = httpRequest.params ?? {}
    const actorId = httpRequest.user?.id as Uuid

    const consultationIdOrError = Uuid.create(consultationId)
    if (consultationIdOrError.isLeft()) return unprocessableEntity(consultationIdOrError.value)

    const result = await this.cancelConsultationUseCase.execute({
      actorId,
      consultationId: consultationIdOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
