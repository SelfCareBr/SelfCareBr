import { throwLeft } from '@frontend/common/utils'
import { useMutation, useQueryClient } from 'react-query'

import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

export function useUpdatePsychologist() {
  const queryClient = useQueryClient()
  const updatePsychologistUseCase = useInjectableProvider('updatePsychologistUseCase')

  const mutationFn = throwLeft(updatePsychologistUseCase.execute)

  const { mutateAsync, isLoading } = useMutation({
    mutationFn,
    async onSuccess(_, { psychologistId }) {
      toast.success('Dados do psicólogo atualizados com sucesso')
      queryClient.invalidateQueries({
        queryKey: [cacheConfig.keys.showPsychologist, psychologistId],
      })
      queryClient.invalidateQueries({
        queryKey: [cacheConfig.keys.listPsychologists],
      })
    },
    onError(error) {
      toast.error((error as Error).message)
    },
  })

  return { updatePsychologist: mutateAsync, isLoading }
}
