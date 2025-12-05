import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiCancelConsultationUseCase } from './cancel-consultation-use-case'
import { CancelConsultationUseCaseInterface } from './cancel-consultation-use-case.interface'

export const makeCancelConsultationUseCase = (): CancelConsultationUseCaseInterface =>
  new ApiCancelConsultationUseCase(makeApiUrl('/consultations'), makeHttpClientWithRefreshToken())
