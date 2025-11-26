import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiShowUserUseCase } from './show-user.use-case'
import { ShowUserUseCaseInterface } from './show-users.use-case.interface'

export const makeShowUserUseCase = (): ShowUserUseCaseInterface =>
  new ApiShowUserUseCase(makeApiUrl('/users/:userId/'), makeHttpClientWithRefreshToken())
