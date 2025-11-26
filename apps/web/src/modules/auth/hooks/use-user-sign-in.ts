import { useMutation } from 'react-query'

import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

export function useUserSignIn() {
  const signInUseCase = useInjectableProvider('signInUseCase')

  const { mutateAsync: signInMutation, isLoading } = useMutation({
    mutationFn: signInUseCase.execute,
    onSuccess(response) {
      if (response.isLeft()) {
        toast.error(response.value.message)
        return
      }
    },
  })

  return { signInMutation, isLoading }
}
