import { useMutation } from 'react-query'

import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

export function useForgotPassword() {
  const userForgotPasswordUseCase = useInjectableProvider('forgotPasswordUseCase')
  const psychologistForgotPasswordUseCase = useInjectableProvider(
    'psychologistForgotPasswordUseCase'
  )

  const { mutateAsync: forgotPasswordMutation, isLoading } = useMutation({
    mutationFn: async (input: Parameters<typeof userForgotPasswordUseCase.execute>[0]) => {
      const first = await userForgotPasswordUseCase.execute(input)
      if (first.isRight()) return first
      const second = await psychologistForgotPasswordUseCase.execute(input)
      return second
    },
    onSuccess(response) {
      if (response.isLeft()) {
        toast.error(response.value.message)
        return
      }
    },
  })

  return { forgotPasswordMutation, isLoading }
}
