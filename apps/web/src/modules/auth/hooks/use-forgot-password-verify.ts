import { useMutation } from 'react-query'

import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

export function useForgotPasswordVerify() {
  const forgotPasswordVerifyUseCase = useInjectableProvider('forgotPasswordVerifyUseCase')

  const { mutateAsync: forgotPasswordVerifyMutation, isLoading } = useMutation({
    mutationFn: forgotPasswordVerifyUseCase.execute,
    onSuccess(response) {
      if (response.isLeft()) {
        toast.error(response.value.message)
        return
      }
    },
  })

  return { forgotPasswordVerifyMutation, isLoading }
}
