import {
  Controller,
  HttpRequest,
  HttpResponse,
  badRequest,
  ok,
  unprocessableEntity,
} from '@backend/shared/application'
import { InvalidArrayError } from '@backend/shared/errors'
import { Time, Uuid, ValueObjectValueInvalidError, WeekDay } from '@backend/shared/value-objects'

import {
  UpdatePsychologistAvailabilitiesUseCase,
  UpdatePsychologistAvailabilitiesUseCaseOutput,
} from '../../../domain/use-cases/update-psychologist-availabilities'

type UpdatePsychologistAvailabilitiesControllerError =
  | ValueObjectValueInvalidError
  | InvalidArrayError

type UpdatePsychologistAvailabilitiesModel =
  | UpdatePsychologistAvailabilitiesControllerError
  | UpdatePsychologistAvailabilitiesUseCaseOutput.Error
  | UpdatePsychologistAvailabilitiesUseCaseOutput.Success

export class UpdatePsychologistAvailabilitiesController implements Controller {
  constructor(
    private updatePsychologistAvailabilitiesUseCase: UpdatePsychologistAvailabilitiesUseCase
  ) {}

  async handle(
    httpRequest: HttpRequest
  ): Promise<HttpResponse<UpdatePsychologistAvailabilitiesModel>> {
    const psychologistId = httpRequest?.params?.psychologistId
    const { availabilities } = httpRequest.body ?? {}

    const psychologistIdOrError = Uuid.create(psychologistId)
    if (psychologistIdOrError.isLeft()) return unprocessableEntity(psychologistIdOrError.value)

    if (!Array.isArray(availabilities))
      return unprocessableEntity(new InvalidArrayError('availabilities'))

    const parsedAvailabilities: { weekDay: WeekDay; timeSlots: Time[] }[] = []

    for (const availability of availabilities) {
      if (!availability || typeof availability !== 'object') {
        return unprocessableEntity(new InvalidArrayError('availabilities'))
      }

      const weekDayOrError = WeekDay.create(availability.weekDay)
      if (weekDayOrError.isLeft()) return unprocessableEntity(weekDayOrError.value)

      if (!Array.isArray(availability.timeSlots) || availability.timeSlots.length === 0)
        return unprocessableEntity(new InvalidArrayError('availabilities'))

      const timeSlots: Time[] = []

      for (const timeSlot of availability.timeSlots) {
        const timeSlotOrError = Time.create(timeSlot)
        if (timeSlotOrError.isLeft()) return unprocessableEntity(timeSlotOrError.value)

        timeSlots.push(timeSlotOrError.value)
      }

      parsedAvailabilities.push({
        weekDay: weekDayOrError.value,
        timeSlots,
      })
    }

    const result = await this.updatePsychologistAvailabilitiesUseCase.execute({
      psychologistId: psychologistIdOrError.value,
      availabilities: parsedAvailabilities,
    })

    if (result.isLeft()) return badRequest(result.value)

    return ok(result.value)
  }
}
