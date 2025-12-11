import { throwLeft } from '@frontend/common/utils'
import { useMutation } from 'react-query'

import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

export function useUpdatePsychologistProfilePassword() {
  const updatePsychologistProfilePasswordUseCase = useInjectableProvider(
    'updatePsychologistProfilePasswordUseCase'
  )

  const mutationFn = throwLeft(updatePsychologistProfilePasswordUseCase.execute)

  const { mutateAsync, isLoading } = useMutation({
    mutationFn,
    onSuccess() {
      toast.success('Senha atualizada com sucesso')
    },
    onError(error) {
      toast.error((error as Error).message)
    },
  })

  return { updatePsychologistProfilePassword: mutateAsync, isLoading }
}
