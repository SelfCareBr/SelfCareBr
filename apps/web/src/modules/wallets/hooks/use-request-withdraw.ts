import { throwLeft } from '@frontend/common/utils'
import { useMutation } from 'react-query'

import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'
import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

import { useWallet } from './use-wallet'

export function useRequestWithdraw() {
  const { account } = useAuth()
  const requestPsychologistWithdrawUseCase = useInjectableProvider(
    'requestPsychologistWithdrawUseCase'
  )
  const requestUserWithdrawUseCase = useInjectableProvider('requestUserWithdrawUseCase')
  const requestWithdrawUseCase =
    account?.type === 'psychologist'
      ? requestPsychologistWithdrawUseCase
      : requestUserWithdrawUseCase
  const { invalidate } = useWallet()

  const execute = throwLeft((input: Parameters<typeof requestWithdrawUseCase.execute>[0]) =>
    requestWithdrawUseCase.execute(input)
  )

  const { mutateAsync, isLoading } = useMutation({
    mutationFn: execute,
    async onSuccess() {
      toast.success('Solicitação de saque enviada')
      await invalidate()
    },
    onError(error) {
      toast.error((error as Error).message)
    },
  })

  return { requestWithdraw: mutateAsync, isLoading }
}
