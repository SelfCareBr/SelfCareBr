import { RefreshTokenServiceInterface } from '@frontend/common/decorators'

import { getAccountKey } from '@/modules/auth/core/utils/get-account-gey'
import type { AccountModel } from '@/modules/auth/models/account.model'

import { ApiRefreshAccountTokenService } from '../../domain/services/api-refresh-account-token'
import { makeLocalStorageAdapter } from '../cache/make-local-storage-adapter'
import { makeApiUrl } from '../http/make-api-url'
import { makeAxiosHttpClient } from '../http/make-axios-http-client'

export const makeRefreshAccountTokenService = (): RefreshTokenServiceInterface => {
  const httpClient = makeAxiosHttpClient()
  const storage = makeLocalStorageAdapter()

  const userRefreshTokenService = new ApiRefreshAccountTokenService(
    makeApiUrl('/users/refresh-token'),
    httpClient
  )

  const psychologistRefreshTokenService = new ApiRefreshAccountTokenService(
    makeApiUrl('/psychologists/refresh-token'),
    httpClient
  )

  return {
    execute: async (refreshToken: string) => {
      const accountKey = await getAccountKey()
      const account = storage.get(accountKey) as AccountModel | null

      const service =
        account?.type === 'psychologist' ? psychologistRefreshTokenService : userRefreshTokenService

      return service.execute(refreshToken)
    },
  }
}
