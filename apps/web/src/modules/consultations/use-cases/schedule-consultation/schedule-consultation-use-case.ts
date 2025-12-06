import { HttpClient } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'
import { handleApiResponse } from '@frontend/common/utils'

import { Either } from '@shared/contracts'

import {
  ScheduleConsultationUseCaseError,
  ScheduleConsultationUseCaseInput,
  ScheduleConsultationUseCaseInterface,
  ScheduleConsultationUseCaseSuccess,
} from './schedule-consultation-use-case.interface'

export class ApiScheduleConsultationUseCase implements ScheduleConsultationUseCaseInterface {
  constructor(
    private readonly url: string,
    private readonly httpClient: HttpClient
  ) {}

  execute = async (
    input: ScheduleConsultationUseCaseInput
  ): Promise<Either<ScheduleConsultationUseCaseError, ScheduleConsultationUseCaseSuccess>> => {
    const response = await this.httpClient.request<
      ApiSuccess<ScheduleConsultationUseCaseSuccess>,
      ApiError<ScheduleConsultationUseCaseError>
    >({
      url: this.url,
      method: 'post',
      body: {
        psychologistId: input.psychologistId,
        date: input.date,
        timeSlot: input.timeSlot,
        timezoneOffsetMinutes: input.timezoneOffsetMinutes,
      },
    })

    return handleApiResponse(response)
  }
}
