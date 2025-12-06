import { throwLeft } from '@frontend/common/utils'
import { useMutation, useQueryClient } from 'react-query'

import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

type ScheduleInput = {
  psychologistId: string
  date: string
  timeSlot: string
  userId?: string
  timezoneOffsetMinutes?: number
}

export function useScheduleConsultation() {
  const queryClient = useQueryClient()
  const scheduleConsultationUseCase = useInjectableProvider('scheduleConsultationUseCase')

  const mutationFn = throwLeft(scheduleConsultationUseCase.execute)

  const { mutateAsync, isLoading } = useMutation({
    mutationFn,
    onSuccess(_, { psychologistId, userId }) {
      toast.success('Consulta agendada com sucesso')
      queryClient.invalidateQueries({
        queryKey: [cacheConfig.keys.showPsychologist, psychologistId],
      })
      // Recarrega dados do usuário logado (ou qualquer showUser em cache)
      queryClient.invalidateQueries({
        queryKey: [cacheConfig.keys.showUser],
        exact: false,
      })
      // Também invalida o cache genérico de wallet, caso esteja aberto
      queryClient.invalidateQueries({
        queryKey: [cacheConfig.keys.wallet],
        exact: false,
      })
    },
    onError(error) {
      toast.error((error as Error).message)
    },
  })

  return { scheduleConsultation: (data: ScheduleInput) => mutateAsync(data), isLoading }
}
