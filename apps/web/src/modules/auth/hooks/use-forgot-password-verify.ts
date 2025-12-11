import { useMutation } from 'react-query'

import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

function isCpf(identifier: string) {
  const digits = (identifier ?? '').replace(/\D/g, '')
  return digits.length === 11
}

export function useForgotPasswordVerify() {
  const userForgotPasswordVerifyUseCase = useInjectableProvider('forgotPasswordVerifyUseCase')
  const psychologistForgotPasswordVerifyUseCase = useInjectableProvider(
    'psychologistForgotPasswordVerifyUseCase'
  )

  const { mutateAsync: forgotPasswordVerifyMutation, isLoading } = useMutation({
    mutationFn: async (input: { identifier: string }) => {
      if (isCpf(input.identifier)) {
        return userForgotPasswordVerifyUseCase.execute({ cpf: input.identifier })
      }
      return psychologistForgotPasswordVerifyUseCase.execute({ crp: input.identifier })
    },
    onSuccess(response) {
      if (response.isLeft()) {
        toast.error(response.value.message)
        return
      }
    },
  })

  return { forgotPasswordVerifyMutation, isLoading }
}
