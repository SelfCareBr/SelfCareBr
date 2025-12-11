import { useMutation } from 'react-query'

import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

export function useForgotPasswordConfirm() {
  const userForgotPasswordConfirmUseCase = useInjectableProvider('forgotPasswordConfirmUseCase')
  const psychologistForgotPasswordConfirmUseCase = useInjectableProvider(
    'psychologistForgotPasswordConfirmUseCase'
  )

  const { mutateAsync: forgotPasswordConfirmMutation, isLoading } = useMutation({
    mutationFn: async (input: { confirmationCode: string; identifier: string }) => {
      if (input.identifier.replace(/\D/g, '').length === 11) {
        return userForgotPasswordConfirmUseCase.execute({
          confirmationCode: input.confirmationCode,
          cpf: input.identifier,
        })
      }
      return psychologistForgotPasswordConfirmUseCase.execute({
        confirmationCode: input.confirmationCode,
        crp: input.identifier,
      })
    },
    onSuccess(response) {
      if (response.isLeft()) {
        toast.error(response.value.message)
        return
      }
    },
  })

  return { forgotPasswordConfirmMutation, isLoading }
}
