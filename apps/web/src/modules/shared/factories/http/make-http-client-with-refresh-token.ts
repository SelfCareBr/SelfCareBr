import { RefreshTokenDecorator } from '@frontend/common/decorators'
import { AccountEventsPubSub } from '@frontend/common/helpers/account-events-pub-sub'
import { HttpClient } from '@frontend/common/protocols'

import { getAccountKey } from '@/modules/auth/core/utils/get-account-gey'

import { makeLocalStorageAdapter } from '../cache/make-local-storage-adapter'
import { makeRefreshAccountTokenService } from '../services/make-refresh-account-token-service'
import { makeAuthorizedHttpClient } from './make-authorized-http-client'

export const makeHttpClientWithRefreshToken = (): HttpClient =>
  new RefreshTokenDecorator({
    httpClient: makeAuthorizedHttpClient(),
    storage: makeLocalStorageAdapter(),
    refreshAccountTokenService: makeRefreshAccountTokenService(),
    accountEventPubSub: AccountEventsPubSub.getInstance(),
    getKey: getAccountKey,
  })
