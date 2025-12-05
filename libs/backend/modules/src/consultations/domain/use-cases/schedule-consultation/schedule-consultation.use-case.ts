import { Either, left, right } from '@backend/shared/contracts'
import {
  ConsultationAlreadyBookedError,
  ConsultationSlotUnavailableError,
  ListOfEntities,
  NotFoundError,
} from '@backend/shared/errors'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  ConsultationStatus,
  ConsultationStatusTypes,
  ScheduledAt,
  Time,
  Uuid,
} from '@backend/shared/value-objects'

import { PsychologistsRepositoryInterface } from '../../../../psychologists/domain/contracts/database/repositories'
import { UsersRepositoryInterface } from '../../../../users/domain/contracts/database/repositories'
import { ConsultationsRepositoryInterface } from '../../contracts/database/repositories'
import { Consultation } from '../../entities'

type Input = {
  userId: Uuid
  psychologistId: Uuid
  date: Date
  timeSlot: Time
}

export namespace ScheduleConsultationUseCaseOutput {
  export type Error =
    | NotFoundError
    | ConsultationSlotUnavailableError
    | ConsultationAlreadyBookedError
  export type ConsultationData = {
    id: string
    userId: string
    psychologistId: string
    scheduledAt: string
    status: ConsultationStatusTypes
  }
  export type Success = { consultation: ConsultationData }
}

export class ScheduleConsultationUseCase {
  constructor(
    private consultationsRepository: ConsultationsRepositoryInterface,
    private psychologistsRepository: PsychologistsRepositoryInterface,
    private usersRepository: UsersRepositoryInterface
  ) {}

  async execute(
    input: Input
  ): Promise<
    Either<ScheduleConsultationUseCaseOutput.Error, ScheduleConsultationUseCaseOutput.Success>
  > {
    const user = await this.usersRepository.findFirst({
      filter: { id: input.userId },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!user) return left(new NotFoundError(ListOfEntities.USER))

    const psychologist = await this.psychologistsRepository.findFirst({
      filter: { id: input.psychologistId },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    if (!psychologist) return left(new NotFoundError(ListOfEntities.PSYCHOLOGIST))

    const scheduledAt = this.buildScheduledAt(input.date, input.timeSlot)
    const weekDay = this.getWeekDayString(scheduledAt)

    const availability = psychologist.props.availabilities.find(
      (availability) => availability.weekDay === weekDay
    )

    if (!availability || !availability.timeSlots.includes(input.timeSlot.value)) {
      return left(new ConsultationSlotUnavailableError())
    }

    const slotTaken = await this.consultationsRepository.findByPsychologistAndDate({
      psychologistId: input.psychologistId,
      scheduledAt,
    })
    if (slotTaken) return left(new ConsultationAlreadyBookedError())

    const userSlotTaken = await this.consultationsRepository.findByUserAndDate({
      userId: input.userId,
      scheduledAt,
    })
    if (userSlotTaken) return left(new ConsultationAlreadyBookedError())

    const consultation = Consultation.create({
      props: {
        userId: input.userId,
        psychologistId: input.psychologistId,
        scheduledAt: ScheduledAt.create(scheduledAt).value as ScheduledAt,
        status: ConsultationStatus.create(ConsultationStatusTypes.SCHEDULED)
          .value as ConsultationStatus,
        deletedAt: null,
      },
      id: null,
      createdAt: null,
      updatedAt: null,
    })

    await this.consultationsRepository.save(consultation)

    return right({
      consultation: {
        id: consultation.id.value,
        userId: consultation.userId,
        psychologistId: consultation.psychologistId,
        scheduledAt: consultation.scheduledAt.toISOString(),
        status: consultation.status,
      },
    })
  }

  private buildScheduledAt(date: Date, timeSlot: Time): Date {
    const hours = Number(timeSlot.value.split(':')[0])
    const minutes = Number(timeSlot.value.split(':')[1])

    const scheduledAt = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      hours,
      minutes,
      0,
      0
    )

    return scheduledAt
  }

  private getWeekDayString(date: Date) {
    const weekDays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']

    return weekDays[date.getDay()]
  }
}
