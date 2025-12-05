import { throwLeft } from '@frontend/common/utils'
import { useQuery } from 'react-query'

import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

export function useListPsychologists() {
  const listPsychologistsUseCase = useInjectableProvider('listPsychologistsUseCase')

  const queryFn = throwLeft(() => listPsychologistsUseCase.execute())

  const {
    data: psychologists = [],
    isLoading,
    isFetching,
    isError,
  } = useQuery({
    queryKey: [cacheConfig.keys.listPsychologists],
    queryFn,
    onError(error) {
      toast.error((error as Error).message)
    },
  })

  return { psychologists, isLoading, isFetching, isError }
}
