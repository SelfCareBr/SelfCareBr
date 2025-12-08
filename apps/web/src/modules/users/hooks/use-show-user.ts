import { throwLeft } from '@frontend/common/utils'
import { useQuery } from 'react-query'

import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

type UseShowUserOptions = {
  enabled?: boolean
}

export function useShowUser(userId: string, options: UseShowUserOptions = {}) {
  const showUserUseCase = useInjectableProvider('showUserUseCase')

  const { data: user, ...queryResult } = useQuery({
    queryKey: [cacheConfig.keys.showUser, { userId }],
    queryFn: throwLeft(() => showUserUseCase.execute({ userId })),
    enabled: options.enabled ?? true,
    staleTime: 0,
    refetchOnMount: 'always',
    refetchOnWindowFocus: false,
    onError(error) {
      toast.error((error as Error).message)
    },
  })

  return {
    user,
    ...queryResult,
  }
}
