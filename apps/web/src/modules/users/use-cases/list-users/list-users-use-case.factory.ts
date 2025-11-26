import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiListUsersUseCase } from './list-users-use-case'
import { ListUsersUseCaseInterface } from './list-users-use-case.interface'

export const makeListUsersUseCase = (): ListUsersUseCaseInterface =>
  new ApiListUsersUseCase(makeApiUrl('/users'), makeHttpClientWithRefreshToken())
