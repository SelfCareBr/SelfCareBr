import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiUpdateUserUseCase } from './update-user-use-case'
import { UpdateUserUseCaseInterface } from './update-user-use-case.interface'

export const makeUpdateUserUseCase = (): UpdateUserUseCaseInterface =>
  new ApiUpdateUserUseCase(makeApiUrl('/users/:userId'), makeHttpClientWithRefreshToken())
