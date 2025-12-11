import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiUpdatePsychologistProfileAvatarUseCase } from './update-psychologist-profile-avatar-use-case'
import { UpdatePsychologistProfileAvatarUseCaseInterface } from './update-psychologist-profile-avatar-use-case.interface'

export const makeUpdatePsychologistProfileAvatarUseCase =
  (): UpdatePsychologistProfileAvatarUseCaseInterface =>
    new ApiUpdatePsychologistProfileAvatarUseCase(
      makeApiUrl('/psychologists/profile/avatar'),
      makeHttpClientWithRefreshToken()
    )
