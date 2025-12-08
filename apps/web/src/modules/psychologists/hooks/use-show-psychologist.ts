import { throwLeft } from '@frontend/common/utils'
import { useQuery } from 'react-query'

import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

type UseShowPsychologistOptions = {
  enabled?: boolean
}

export function useShowPsychologist(
  psychologistId: string,
  options: UseShowPsychologistOptions = {}
) {
  const showPsychologistUseCase = useInjectableProvider('showPsychologistUseCase')

  const queryFn = throwLeft(() => showPsychologistUseCase.execute(psychologistId))

  const { data, isLoading, isFetching, isError } = useQuery({
    queryKey: [cacheConfig.keys.showPsychologist, psychologistId],
    queryFn,
    enabled: options.enabled ?? Boolean(psychologistId),
    onError(error) {
      toast.error((error as Error).message)
    },
  })

  return { psychologist: data, isLoading, isFetching, isError }
}
