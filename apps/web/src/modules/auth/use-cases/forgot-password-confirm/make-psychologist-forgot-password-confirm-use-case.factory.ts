import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeAxiosHttpClient } from '@/modules/shared/factories/http/make-axios-http-client'

import { ApiPsychologistForgotPasswordConfirmUseCase } from './psychologist-forgot-password-confirm-use-case'

export const makePsychologistForgotPasswordConfirmUseCase = () => {
  return new ApiPsychologistForgotPasswordConfirmUseCase(
    makeApiUrl('/psychologists/forgot-confirm'),
    makeAxiosHttpClient()
  )
}
