import { throwLeft } from '@frontend/common/utils'
import { useMutation, useQueryClient } from 'react-query'

import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

export function useUpdateUser() {
  const queryClient = useQueryClient()
  const updateUserUseCase = useInjectableProvider('updateUserUseCase')

  const mutationFn = throwLeft(updateUserUseCase.execute)

  const { mutateAsync, isLoading } = useMutation({
    mutationFn,
    async onSuccess(_, { userId }) {
      toast.success('Usuário atualizado com sucesso')
      queryClient.invalidateQueries({
        queryKey: [cacheConfig.keys.listUsers],
      })
      queryClient.invalidateQueries({
        queryKey: [cacheConfig.keys.showUser, { userId }],
      })
    },
    onError(error) {
      toast.error((error as Error).message)
    },
  })

  return { updateUser: mutateAsync, isLoading }
}
