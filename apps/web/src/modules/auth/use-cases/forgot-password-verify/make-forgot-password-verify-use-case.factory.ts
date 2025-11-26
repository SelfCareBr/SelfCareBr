import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeAxiosHttpClient } from '@/modules/shared/factories/http/make-axios-http-client'

import { ApiForgotPasswordVerifyUseCase } from './forgot-password-verify-use-case'

export const makeForgotPasswordVerifyUseCase = () => {
  return new ApiForgotPasswordVerifyUseCase(
    makeApiUrl('/users/forgot-verify'),
    makeAxiosHttpClient()
  )
}
