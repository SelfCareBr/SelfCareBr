import { UnexpectedError } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

export type ScheduleConsultationUseCaseInput = {
  psychologistId: string
  date: string
  timeSlot: string
  userId?: string
  timezoneOffsetMinutes?: number
}

export type ScheduleConsultationUseCaseSuccess = {
  consultation: {
    id: string
    userId: string
    psychologistId: string
    scheduledAt: string
    status: string
  }
}

export type ScheduleConsultationUseCaseError = UnexpectedError

export interface ScheduleConsultationUseCaseInterface {
  execute(
    input: ScheduleConsultationUseCaseInput
  ): Promise<Either<ScheduleConsultationUseCaseError, ScheduleConsultationUseCaseSuccess>>
}
