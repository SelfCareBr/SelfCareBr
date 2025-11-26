import { AuthorizeHttpClientDecorator } from '@frontend/common/decorators'
import { HttpClient } from '@frontend/common/protocols'

import { getAccountKey } from '@/modules/auth/core/utils/get-account-gey'

import { makeLocalStorageAdapter } from '../cache/make-local-storage-adapter'
import { makeAxiosHttpClient } from './make-axios-http-client'

export const makeAuthorizedHttpClient = (): HttpClient =>
  new AuthorizeHttpClientDecorator(makeLocalStorageAdapter(), makeAxiosHttpClient(), getAccountKey)
