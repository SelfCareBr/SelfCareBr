import { ApiAuthenticateUseCase } from '@/modules/shared/domain/use-cases/api-authenticate.use-case'
import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeAxiosHttpClient } from '@/modules/shared/factories/http/make-axios-http-client'

export const makeAuthenticateUseCase = () => {
  return new ApiAuthenticateUseCase(makeApiUrl('/users/signin'), makeAxiosHttpClient())
}
