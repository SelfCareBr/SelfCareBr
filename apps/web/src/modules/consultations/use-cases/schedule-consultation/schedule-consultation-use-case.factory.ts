import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiScheduleConsultationUseCase } from './schedule-consultation-use-case'
import { ScheduleConsultationUseCaseInterface } from './schedule-consultation-use-case.interface'

export const makeScheduleConsultationUseCase = (): ScheduleConsultationUseCaseInterface =>
  new ApiScheduleConsultationUseCase(makeApiUrl('/consultations'), makeHttpClientWithRefreshToken())
