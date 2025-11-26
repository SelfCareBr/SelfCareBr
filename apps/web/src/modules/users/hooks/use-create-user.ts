import { throwLeft } from '@frontend/common/utils'
import { useMutation, useQueryClient } from 'react-query'

import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

export function useCreateUser() {
  const queryClient = useQueryClient()
  const createUserUseCase = useInjectableProvider('createUserUseCase')

  const mutationFn = throwLeft(createUserUseCase.execute)

  const { mutateAsync, isLoading } = useMutation({
    mutationFn,
    onSuccess() {
      toast.success('Usuário criado com sucesso')
      queryClient.invalidateQueries({ queryKey: cacheConfig.keys.listUsers })
    },
    onError(error) {
      toast.error((error as Error).message)
    },
  })

  return { createUser: mutateAsync, isLoading }
}
