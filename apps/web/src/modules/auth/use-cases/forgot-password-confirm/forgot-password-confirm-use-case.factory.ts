import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeAxiosHttpClient } from '@/modules/shared/factories/http/make-axios-http-client'

import { ApiForgotPasswordConfirmUseCase } from './forgot-password-confirm-use-case'

export const makeForgotPasswordConfirmUseCase = () => {
  return new ApiForgotPasswordConfirmUseCase(
    makeApiUrl('/users/forgot-confirm'),
    makeAxiosHttpClient()
  )
}
