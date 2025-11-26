import { throwLeft } from '@frontend/common/utils'
import { useMutation, useQueryClient } from 'react-query'

import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

export function useRemoveUser() {
  const queryClient = useQueryClient()

  const removeUserUseCase = useInjectableProvider('removeUserUseCase')

  const mutationFn = throwLeft(removeUserUseCase.execute)

  const { isLoading, mutateAsync } = useMutation({
    mutationFn,
    async onSuccess() {
      queryClient.invalidateQueries({ queryKey: [cacheConfig.keys.listUsers] })
      toast.success('Usuário removido com sucesso.')
    },
    onError(error) {
      toast.error((error as Error).message)
    },
  })

  return { removeUser: mutateAsync, isLoading }
}
