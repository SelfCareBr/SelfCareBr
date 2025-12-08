import { throwLeft } from '@frontend/common/utils'
import { useMutation, useQueryClient } from 'react-query'

import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

type CompleteInput = {
  consultationId: string
  psychologistId?: string
  userId?: string
}

export function useCompleteConsultation() {
  const queryClient = useQueryClient()
  const completeConsultationUseCase = useInjectableProvider('completeConsultationUseCase')
  const execute = throwLeft(completeConsultationUseCase.execute)

  const { mutateAsync, isLoading } = useMutation({
    mutationFn: ({ consultationId }: CompleteInput) => execute({ consultationId }),
    onSuccess(_, { psychologistId, userId }) {
      toast.success('Consulta concluída')
      if (psychologistId) {
        queryClient.invalidateQueries({
          queryKey: [cacheConfig.keys.showPsychologist, psychologistId],
        })
      }
      if (userId) {
        queryClient.invalidateQueries({
          queryKey: [cacheConfig.keys.showUser, { userId }],
        })
      }
    },
    onError(error) {
      toast.error((error as Error).message)
    },
  })

  return { completeConsultation: (input: CompleteInput) => mutateAsync(input), isLoading }
}
