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
  CreatePsychologistReviewUseCase,
  CreatePsychologistReviewUseCaseOutput,
} from '../../../domain/use-cases/create-review/create-psychologist-review.use-case'

type CreatePsychologistReviewControllerError = ValueObjectValueInvalidError

type CreatePsychologistReviewModel =
  | CreatePsychologistReviewControllerError
  | CreatePsychologistReviewUseCaseOutput.Error
  | CreatePsychologistReviewUseCaseOutput.Success

export class CreatePsychologistReviewController implements Controller {
  constructor(private useCase: CreatePsychologistReviewUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<CreatePsychologistReviewModel>> {
    const { psychologistId } = httpRequest.params ?? {}
    const { rating, comment } = httpRequest.body ?? {}
    const userId = httpRequest.user?.id as Uuid

    const psychologistIdOrError = Uuid.create(psychologistId)
    if (psychologistIdOrError.isLeft()) return unprocessableEntity(psychologistIdOrError.value)

    const parsedRating = Number(rating)
    if (!Number.isFinite(parsedRating)) {
      return unprocessableEntity(new ValueObjectValueInvalidError(rating, 'Rating'))
    }

    const result = await this.useCase.execute({
      psychologistId: psychologistIdOrError.value,
      userId,
      rating: parsedRating,
      comment: typeof comment === 'string' ? comment : undefined,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
