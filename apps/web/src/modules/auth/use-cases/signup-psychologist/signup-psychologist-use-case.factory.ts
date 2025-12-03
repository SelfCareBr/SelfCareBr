import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeAxiosHttpClient } from '@/modules/shared/factories/http/make-axios-http-client'

import { ApiSignUpPsychologistUseCase } from './signup-psychologist-use-case'

export function makeSignUpPsychologistUseCase() {
  return new ApiSignUpPsychologistUseCase(makeApiUrl('/psychologists'), makeAxiosHttpClient())
}
