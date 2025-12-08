import { makeApiUrl } from '@/modules/shared/factories/http/make-api-url'
import { makeHttpClientWithRefreshToken } from '@/modules/shared/factories/http/make-http-client-with-refresh-token'

import { ApiGetWalletUseCase } from './get-wallet-use-case'
import { GetWalletUseCaseInterface } from './get-wallet-use-case.interface'

type ActorType = 'user' | 'psychologist'

export const makeGetWalletUseCase = (actorType: ActorType): GetWalletUseCaseInterface => {
  const basePath = actorType === 'user' ? '/users/wallet' : '/psychologists/wallet'
  return new ApiGetWalletUseCase(makeApiUrl(basePath), makeHttpClientWithRefreshToken())
}
