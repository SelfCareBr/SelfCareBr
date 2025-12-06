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
  GetConsultationCallLinkUseCase,
  GetConsultationCallLinkUseCaseOutput,
} from '../../../domain/use-cases/get-consultation-call-link'

type GetConsultationCallLinkControllerError = ValueObjectValueInvalidError

type GetConsultationCallLinkModel =
  | GetConsultationCallLinkControllerError
  | GetConsultationCallLinkUseCaseOutput.Error
  | GetConsultationCallLinkUseCaseOutput.Success

export class GetConsultationCallLinkController implements Controller {
  constructor(private getConsultationCallLinkUseCase: GetConsultationCallLinkUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<GetConsultationCallLinkModel>> {
    const { consultationId } = httpRequest.params ?? {}
    const actorId = httpRequest.user?.id as Uuid

    const consultationIdOrError = Uuid.create(consultationId)
    if (consultationIdOrError.isLeft()) return unprocessableEntity(consultationIdOrError.value)

    const result = await this.getConsultationCallLinkUseCase.execute({
      consultationId: consultationIdOrError.value,
      actorId,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
