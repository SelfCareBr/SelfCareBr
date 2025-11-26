import { throwLeft } from '@frontend/common/utils'
import { useQuery } from 'react-query'

import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

export function useShowUser(userId: string) {
  const showUserUseCase = useInjectableProvider('showUserUseCase')

  const { data: user, ...queryResult } = useQuery({
    queryKey: [cacheConfig.keys.showUser, { userId }],
    queryFn: throwLeft(() => showUserUseCase.execute({ userId })),
    onError(error) {
      toast.error((error as Error).message)
    },
  })

  return {
    user,
    ...queryResult,
  }
}
