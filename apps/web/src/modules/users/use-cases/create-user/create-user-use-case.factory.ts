import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiCreateUserUseCase } from './create-user-use-case'
import { CreateUserUseCaseInterface } from './create-user-use-case.interface'

export const makeCreateUserUseCase = (): CreateUserUseCaseInterface =>
  new ApiCreateUserUseCase(makeApiUrl('/users/'), makeHttpClientWithRefreshToken())
