import { RefreshTokenServiceInterface } from '@frontend/common/decorators'

import { ApiRefreshAccountTokenService } from '../../domain/services/api-refresh-account-token'
import { makeApiUrl } from '../http/make-api-url'
import { makeAxiosHttpClient } from '../http/make-axios-http-client'

export const makeRefreshAccountTokenService = (): RefreshTokenServiceInterface =>
  new ApiRefreshAccountTokenService(makeApiUrl('/users/refresh-token'), makeAxiosHttpClient())
