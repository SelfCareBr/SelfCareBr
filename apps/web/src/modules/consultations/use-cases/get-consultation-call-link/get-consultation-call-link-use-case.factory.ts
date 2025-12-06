import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiGetConsultationCallLinkUseCase } from './get-consultation-call-link-use-case'
import { GetConsultationCallLinkUseCaseInterface } from './get-consultation-call-link-use-case.interface'

export const makeGetConsultationCallLinkUseCase = (): GetConsultationCallLinkUseCaseInterface =>
  new ApiGetConsultationCallLinkUseCase(
    makeApiUrl('/consultations'),
    makeHttpClientWithRefreshToken()
  )
