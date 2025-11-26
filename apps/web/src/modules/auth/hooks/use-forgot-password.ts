import { useMutation } from 'react-query'

import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

export function useForgotPassword() {
  const forgotPasswordUseCase = useInjectableProvider('forgotPasswordUseCase')

  const { mutateAsync: forgotPasswordMutation, isLoading } = useMutation({
    mutationFn: forgotPasswordUseCase.execute,
    onSuccess(response) {
      if (response.isLeft()) {
        toast.error(response.value.message)
        return
      }
    },
  })

  return { forgotPasswordMutation, isLoading }
}
