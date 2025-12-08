import { useMutation } from 'react-query'

import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

export function useConfirmPsychologistSignIn() {
  const confirmSignInUseCase = useInjectableProvider('confirmPsychologistSignInUseCase')

  const { mutateAsync: confirmSignInMutation, isLoading } = useMutation({
    mutationFn: confirmSignInUseCase.execute,
    onSuccess(response) {
      if (response.isLeft()) {
        toast.error(response.value.message)
        return
      }
    },
  })

  return { confirmSignInMutation, isLoading }
}
