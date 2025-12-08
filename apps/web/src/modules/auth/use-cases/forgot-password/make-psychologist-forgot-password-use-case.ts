import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeAxiosHttpClient } from '@/modules/shared/factories/http/make-axios-http-client'

import { ApiForgotPasswordUseCase } from './forgot-password-use-case.factory'

export const makePsychologistForgotPasswordUseCase = () => {
  return new ApiForgotPasswordUseCase(makeApiUrl('/psychologists/forgot'), makeAxiosHttpClient())
}
