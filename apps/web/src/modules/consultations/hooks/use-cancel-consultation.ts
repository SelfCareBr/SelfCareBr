import { throwLeft } from '@frontend/common/utils'
import { useMutation, useQueryClient } from 'react-query'

import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

type CancelInput = {
  consultationId: string
  userId?: string
  psychologistId?: string
}

export function useCancelConsultation() {
  const queryClient = useQueryClient()
  const cancelConsultationUseCase = useInjectableProvider('cancelConsultationUseCase')

  const execute = throwLeft(cancelConsultationUseCase.execute)

  const { mutateAsync, isLoading } = useMutation({
    mutationFn: ({ consultationId }: CancelInput) => execute({ consultationId }),
    onSuccess(_, { userId, psychologistId }) {
      toast.success('Consulta cancelada com sucesso')
      if (userId) {
        queryClient.invalidateQueries({
          queryKey: [cacheConfig.keys.showUser, { userId }],
        })
      }
      if (psychologistId) {
        queryClient.invalidateQueries({
          queryKey: [cacheConfig.keys.showPsychologist, psychologistId],
        })
      }
    },
    onError(error) {
      toast.error((error as Error).message)
    },
  })

  return { cancelConsultation: (data: CancelInput) => mutateAsync(data), isLoading }
}
