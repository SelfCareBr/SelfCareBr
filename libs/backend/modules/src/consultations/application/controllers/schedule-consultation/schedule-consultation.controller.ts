import {
  Controller,
  HttpRequest,
  HttpResponse,
  badRequest,
  ok,
  unprocessableEntity,
} from '@backend/shared/application'
import { ValueObjectValueInvalidError, Time, Uuid } from '@backend/shared/value-objects'

import {
  ScheduleConsultationUseCase,
  ScheduleConsultationUseCaseOutput,
} from '../../../domain/use-cases/schedule-consultation'

type ScheduleConsultationControllerError = ValueObjectValueInvalidError

type ScheduleConsultationModel =
  | ScheduleConsultationControllerError
  | ScheduleConsultationUseCaseOutput.Error
  | ScheduleConsultationUseCaseOutput.Success

export class ScheduleConsultationController implements Controller {
  constructor(private scheduleConsultationUseCase: ScheduleConsultationUseCase) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse<ScheduleConsultationModel>> {
    const { psychologistId, date, timeSlot } = httpRequest.body ?? {}
    const userId = httpRequest.user?.id as Uuid

    const psychologistIdOrError = Uuid.create(psychologistId)
    if (psychologistIdOrError.isLeft()) return unprocessableEntity(psychologistIdOrError.value)

    const parsedDate = new Date(date)
    if (!date || Number.isNaN(parsedDate.valueOf())) {
      return unprocessableEntity(new ValueObjectValueInvalidError(date, 'Date'))
    }

    const timeSlotOrError = Time.create(timeSlot)
    if (timeSlotOrError.isLeft()) return unprocessableEntity(timeSlotOrError.value)

    const result = await this.scheduleConsultationUseCase.execute({
      userId,
      psychologistId: psychologistIdOrError.value,
      date: parsedDate,
      timeSlot: timeSlotOrError.value,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
