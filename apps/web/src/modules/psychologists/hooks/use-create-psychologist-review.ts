import { throwLeft } from '@frontend/common/utils'
import { useMutation, useQueryClient } from 'react-query'

import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

type Input = {
  psychologistId: string
  rating: number
  comment?: string
}

export function useCreatePsychologistReview() {
  const queryClient = useQueryClient()
  const useCase = useInjectableProvider('createPsychologistReviewUseCase')
  const execute = throwLeft(useCase.execute)

  const { mutateAsync, isLoading } = useMutation({
    mutationFn: (input: Input) => execute(input),
    onSuccess(_, { psychologistId }) {
      toast.success('Avaliação enviada com sucesso!')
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

  return {
    createReview: (input: Input) => mutateAsync(input),
    isLoading,
  }
}
