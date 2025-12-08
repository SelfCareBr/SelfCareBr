import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiUpdatePsychologistProfilePasswordUseCase } from './update-psychologist-profile-password-use-case'
import { UpdatePsychologistProfilePasswordUseCaseInterface } from './update-psychologist-profile-password-use-case.interface'

export const makeUpdatePsychologistProfilePasswordUseCase =
  (): UpdatePsychologistProfilePasswordUseCaseInterface =>
    new ApiUpdatePsychologistProfilePasswordUseCase(
      makeApiUrl('/psychologists/profile/password'),
      makeHttpClientWithRefreshToken()
    )
