import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiRequestWithdrawUseCase } from './request-withdraw-use-case'
import { RequestWithdrawUseCaseInterface } from './request-withdraw-use-case.interface'

type ActorType = 'user' | 'psychologist'

export const makeRequestWithdrawUseCase = (
  actorType: ActorType
): RequestWithdrawUseCaseInterface => {
  const basePath = actorType === 'user' ? '/users/withdraw' : '/psychologists/withdraw'
  return new ApiRequestWithdrawUseCase(makeApiUrl(basePath), makeHttpClientWithRefreshToken())
}
