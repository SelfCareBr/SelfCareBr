import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeAxiosHttpClient } from '@/modules/shared/factories/http/make-axios-http-client'

import { ApiConfirmSignInUseCase } from './confirm-signin-use-case'

export function makeConfirmSignInUseCase() {
  return new ApiConfirmSignInUseCase(makeApiUrl('/users/confirm-signin'), makeAxiosHttpClient())
}
