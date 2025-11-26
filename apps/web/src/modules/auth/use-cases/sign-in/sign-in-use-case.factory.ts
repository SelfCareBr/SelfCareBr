import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiSignInUseCase } from './sign-in-use-case'

export function makeSignInUseCase() {
  return new ApiSignInUseCase(makeApiUrl('/users/signin'), makeHttpClientWithRefreshToken())
}
