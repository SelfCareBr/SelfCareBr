import { throwLeft } from '@frontend/common/utils'
import { useQuery } from 'react-query'

import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

export function useListUsers() {
  const listUsersUseCase = useInjectableProvider('listUsersUseCase')

  const queryFn = throwLeft(() => listUsersUseCase.execute())

  const { data: usersList = [], isLoading } = useQuery({
    queryKey: [cacheConfig.keys.listUsers],
    queryFn,
    onError(error) {
      toast.error((error as Error).message)
    },
  })

  return {
    usersList,
    isLoading,
  }
}
