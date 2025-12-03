import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeAxiosHttpClient } from '@/modules/shared/factories/http/make-axios-http-client'

import { ApiConfirmPsychologistSignInUseCase } from './confirm-psychologist-signin-use-case'

export function makeConfirmPsychologistSignInUseCase() {
  return new ApiConfirmPsychologistSignInUseCase(
    makeApiUrl('/psychologists/confirm-signin'),
    makeAxiosHttpClient()
  )
}
