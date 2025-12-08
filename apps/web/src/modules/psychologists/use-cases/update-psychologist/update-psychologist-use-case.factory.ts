import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiUpdatePsychologistUseCase } from './update-psychologist-use-case'
import { UpdatePsychologistUseCaseInterface } from './update-psychologist-use-case.interface'

export const makeUpdatePsychologistUseCase = (): UpdatePsychologistUseCaseInterface =>
  new ApiUpdatePsychologistUseCase(makeApiUrl('/psychologists'), makeHttpClientWithRefreshToken())
