import { Either, left, right } from '@backend/shared/contracts'
import {
  DuplicatedAvailabilityDayError,
  DuplicatedAvailabilityTimeError,
  InvalidArrayError,
  ListOfEntities,
  NotFoundError,
} from '@backend/shared/errors'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Time,
  Uuid,
  WeekDay,
} from '@backend/shared/value-objects'

import { PsychologistsRepositoryInterface } from '../../contracts/database/repositories'
import { PsychologistAvailability, PsychologistAvailabilityPresentation } from '../../entities'

type AvailabilityInput = {
  weekDay: WeekDay
  timeSlots: Time[]
}

type Input = {
  psychologistId: Uuid
  availabilities: AvailabilityInput[]
}

export namespace UpdatePsychologistAvailabilitiesUseCaseOutput {
  export type Error =
    | NotFoundError
    | InvalidArrayError
    | DuplicatedAvailabilityDayError
    | DuplicatedAvailabilityTimeError
  export type Success = {
    availabilities: PsychologistAvailabilityPresentation[]
  }
}

export class UpdatePsychologistAvailabilitiesUseCase {
  constructor(private psychologistsRepository: PsychologistsRepositoryInterface) {}

  async execute(
    input: Input
  ): Promise<
    Either<
      UpdatePsychologistAvailabilitiesUseCaseOutput.Error,
      UpdatePsychologistAvailabilitiesUseCaseOutput.Success
    >
  > {
    const psychologist = await this.psychologistsRepository.findFirst({
      filter: { id: input.psychologistId },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!psychologist) return left(new NotFoundError(ListOfEntities.PSYCHOLOGIST))

    const availabilitiesOrError = this.validateAvailabilities(input.availabilities)
    if (availabilitiesOrError.isLeft()) return left(availabilitiesOrError.value)

    const availabilities = input.availabilities.map((availability) =>
      PsychologistAvailability.create({
        weekDay: availability.weekDay,
        timeSlots: availability.timeSlots,
      })
    )

    psychologist.updateAvailabilities(availabilities)

    await this.psychologistsRepository.save(psychologist)

    return right({ availabilities: psychologist.availabilities })
  }

  private validateAvailabilities(
    availabilities: AvailabilityInput[]
  ): Either<
    InvalidArrayError | DuplicatedAvailabilityDayError | DuplicatedAvailabilityTimeError,
    true
  > {
    const weekDays = new Set<string>()

    for (const availability of availabilities) {
      const weekDayValue = availability.weekDay.value
      if (weekDays.has(weekDayValue)) return left(new DuplicatedAvailabilityDayError())

      weekDays.add(weekDayValue)

      const timeSlotsSet = new Set<string>()

      for (const timeSlot of availability.timeSlots) {
        const timeValue = timeSlot.value
        if (timeSlotsSet.has(timeValue)) return left(new DuplicatedAvailabilityTimeError())

        timeSlotsSet.add(timeValue)
      }
    }

    return right(true)
  }
}
