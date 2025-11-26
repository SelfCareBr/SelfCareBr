import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiUpdateAvatarProfileUseCase } from './update-avatar-profile-use-case'
import { UpdateAvatarProfileUseCaseInterface } from './update-avatar-profile-use-case.interface'

export const makeUpdateAvatarProfileUseCase = (): UpdateAvatarProfileUseCaseInterface =>
  new ApiUpdateAvatarProfileUseCase(
    makeApiUrl('/users/profile/avatar'),
    makeHttpClientWithRefreshToken()
  )
