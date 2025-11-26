import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeAxiosHttpClient } from '@/modules/shared/factories/http/make-axios-http-client'

import { ApiForgotPasswordUseCase } from './forgot-password-use-case.factory'

export const makeForgotPasswordUseCase = () => {
  return new ApiForgotPasswordUseCase(makeApiUrl('/users/forgot'), makeAxiosHttpClient())
}
