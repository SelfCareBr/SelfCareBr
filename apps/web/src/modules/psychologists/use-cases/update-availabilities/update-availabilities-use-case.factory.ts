import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiUpdateAvailabilitiesUseCase } from './update-availabilities-use-case'
import { UpdateAvailabilitiesUseCaseInterface } from './update-availabilities-use-case.interface'

export const makeUpdateAvailabilitiesUseCase = (): UpdateAvailabilitiesUseCaseInterface =>
  new ApiUpdateAvailabilitiesUseCase(makeApiUrl('/psychologists'), makeHttpClientWithRefreshToken())
