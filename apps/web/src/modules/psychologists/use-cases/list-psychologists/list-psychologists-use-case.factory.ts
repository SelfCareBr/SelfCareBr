import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiListPsychologistsUseCase } from './list-psychologists-use-case'
import { ListPsychologistsUseCaseInterface } from './list-psychologists-use-case.interface'

export const makeListPsychologistsUseCase = (): ListPsychologistsUseCaseInterface =>
  new ApiListPsychologistsUseCase(makeApiUrl('/psychologists'), makeHttpClientWithRefreshToken())
