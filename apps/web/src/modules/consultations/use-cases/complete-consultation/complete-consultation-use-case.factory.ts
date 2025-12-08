import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiCompleteConsultationUseCase } from './complete-consultation-use-case'
import { CompleteConsultationUseCaseInterface } from './complete-consultation-use-case.interface'

export const makeCompleteConsultationUseCase = (): CompleteConsultationUseCaseInterface =>
  new ApiCompleteConsultationUseCase(makeApiUrl('/consultations'), makeHttpClientWithRefreshToken())
