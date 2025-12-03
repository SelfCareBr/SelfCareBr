import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeAxiosHttpClient } from '@/modules/shared/factories/http/make-axios-http-client'

import { ApiSignUpUserUseCase } from './signup-user-use-case'

export function makeSignUpUserUseCase() {
  return new ApiSignUpUserUseCase(makeApiUrl('/users'), makeAxiosHttpClient())
}
