import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiShowPsychologistUseCase } from './show-psychologist-use-case'
import { ShowPsychologistUseCaseInterface } from './show-psychologist-use-case.interface'

export const makeShowPsychologistUseCase = (): ShowPsychologistUseCaseInterface =>
  new ApiShowPsychologistUseCase(makeApiUrl('/psychologists'), makeHttpClientWithRefreshToken())
