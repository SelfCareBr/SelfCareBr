import { throwLeft } from '@frontend/common/utils'
import { useQuery, useQueryClient } from 'react-query'

import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'
import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

export function useWallet() {
  const { account } = useAuth()
  const queryClient = useQueryClient()
  const key = [cacheConfig.keys.wallet, account?.type]

  const getPsychologistWalletUseCase = useInjectableProvider('getPsychologistWalletUseCase')
  const getUserWalletUseCase = useInjectableProvider('getUserWalletUseCase')
  const getWalletUseCase =
    account?.type === 'psychologist' ? getPsychologistWalletUseCase : getUserWalletUseCase

  const queryFn = throwLeft(() => getWalletUseCase.execute())

  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: key,
    queryFn,
    enabled: Boolean(account),
    staleTime: 30_000,
  })

  const invalidate = () => queryClient.invalidateQueries({ queryKey: key })

  return {
    wallet: data?.wallet,
    isLoading,
    isFetching,
    refetch,
    invalidate,
  }
}
