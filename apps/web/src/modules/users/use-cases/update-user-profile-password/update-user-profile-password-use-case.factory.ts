import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiUpdateUserProfilePasswordUseCase } from './update-user-profile-password-use-case'
import { UpdateUserProfilePasswordUseCaseInterface } from './update-user-profile-password.use-case.interface'

export const makeUpdateUserProfilePasswordUseCase = (): UpdateUserProfilePasswordUseCaseInterface =>
  new ApiUpdateUserProfilePasswordUseCase(
    makeApiUrl('/users/profile/password'),
    makeHttpClientWithRefreshToken()
  )
