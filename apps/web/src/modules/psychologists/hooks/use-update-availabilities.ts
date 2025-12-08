import { throwLeft } from '@frontend/common/utils'
import { useMutation, useQueryClient } from 'react-query'

import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

type Input = {
  psychologistId: string
  availabilities: { weekDay: string; timeSlots: string[] }[]
}

export function useUpdateAvailabilities() {
  const queryClient = useQueryClient()
  const useCase = useInjectableProvider('updatePsychologistAvailabilitiesUseCase')
  const execute = throwLeft(useCase.execute)

  const { mutateAsync, isLoading } = useMutation({
    mutationFn: (input: Input) => execute(input),
    onSuccess(_, { psychologistId }) {
      toast.success('Disponibilidade atualizada')
      queryClient.invalidateQueries({
        queryKey: [cacheConfig.keys.showPsychologist, psychologistId],
      })
    },
    onError(error) {
      toast.error((error as Error).message)
    },
  })

  return { updateAvailabilities: (input: Input) => mutateAsync(input), isLoading }
}
