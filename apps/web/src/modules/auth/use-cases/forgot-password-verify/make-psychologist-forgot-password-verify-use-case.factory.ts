import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeAxiosHttpClient } from '@/modules/shared/factories/http/make-axios-http-client'

import { ApiPsychologistForgotPasswordVerifyUseCase } from './psychologist-forgot-password-verify-use-case'

export const makePsychologistForgotPasswordVerifyUseCase = () => {
  return new ApiPsychologistForgotPasswordVerifyUseCase(
    makeApiUrl('/psychologists/forgot-verify'),
    makeAxiosHttpClient()
  )
}
