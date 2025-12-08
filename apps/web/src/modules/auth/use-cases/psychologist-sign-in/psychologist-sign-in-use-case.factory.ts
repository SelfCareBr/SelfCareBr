import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiPsychologistSignInUseCase } from './psychologist-sign-in-use-case'

export function makePsychologistSignInUseCase() {
  return new ApiPsychologistSignInUseCase(
    makeApiUrl('/psychologists/signin'),
    makeHttpClientWithRefreshToken()
  )
}
