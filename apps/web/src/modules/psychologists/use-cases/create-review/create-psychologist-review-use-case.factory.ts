import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiCreatePsychologistReviewUseCase } from './create-psychologist-review-use-case'
import { CreatePsychologistReviewUseCaseInterface } from './create-psychologist-review-use-case.interface'

export const makeCreatePsychologistReviewUseCase = (): CreatePsychologistReviewUseCaseInterface =>
  new ApiCreatePsychologistReviewUseCase(
    makeApiUrl('/psychologists'),
    makeHttpClientWithRefreshToken()
  )
