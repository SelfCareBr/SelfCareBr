import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiRemoveUserUseCase } from './remove-user-use-case'

export const makeRemoveUserUseCase = (): ApiRemoveUserUseCase =>
  new ApiRemoveUserUseCase(makeApiUrl('/users/:userId'), makeHttpClientWithRefreshToken())
