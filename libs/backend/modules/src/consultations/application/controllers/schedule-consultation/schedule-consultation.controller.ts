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
    const { psychologistId, date, timeSlot, timezoneOffsetMinutes } = httpRequest.body ?? {}
    const userId = httpRequest.user?.id as Uuid

    const psychologistIdOrError = Uuid.create(psychologistId)
    if (psychologistIdOrError.isLeft()) return unprocessableEntity(psychologistIdOrError.value)

    const parsedDate = this.parseDate(date)
    if (!parsedDate) return unprocessableEntity(new ValueObjectValueInvalidError(date, 'Date'))

    const timeSlotOrError = Time.create(timeSlot)
    if (timeSlotOrError.isLeft()) return unprocessableEntity(timeSlotOrError.value)

    const parsedTimezoneOffset = this.parseTimezoneOffset(timezoneOffsetMinutes)
    if (parsedTimezoneOffset === null) {
      return unprocessableEntity(
        new ValueObjectValueInvalidError(timezoneOffsetMinutes, 'TimezoneOffsetMinutes')
      )
    }

    const result = await this.scheduleConsultationUseCase.execute({
      userId,
      psychologistId: psychologistIdOrError.value,
      date: parsedDate,
      timeSlot: timeSlotOrError.value,
      timezoneOffsetMinutes: parsedTimezoneOffset ?? 0,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }

  private parseDate(date?: string): Date | null {
    if (!date || typeof date !== 'string') return null
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date)
    if (!match) return null

    const [, year, month, day] = match.map(Number)
    // month in JS Date is 0-based
    const parsed = new Date(year, month - 1, day, 0, 0, 0, 0)
    return Number.isNaN(parsed.valueOf()) ? null : parsed
  }

  private parseTimezoneOffset(offset: unknown): number | null {
    if (offset === undefined || offset === null) return 0
    const parsed = Number(offset)
    if (!Number.isFinite(parsed)) return null

    return parsed
  }
}
