import { useMutation } from 'react-query'

import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

export function useForgotPasswordConfirm() {
  const forgotPasswordConfirmUseCase = useInjectableProvider('forgotPasswordConfirmUseCase')

  const { mutateAsync: forgotPasswordConfirmMutation, isLoading } = useMutation({
    mutationFn: forgotPasswordConfirmUseCase.execute,
    onSuccess(response) {
      if (response.isLeft()) {
        toast.error(response.value.message)
        return
      }
    },
  })

  return { forgotPasswordConfirmMutation, isLoading }
}
