import { throwLeft } from '@frontend/common/utils'
import { useMutation, useQueryClient } from 'react-query'

import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

export function useUpdateAvatarProfile() {
  const queryClient = useQueryClient()

  const updateAvatarProfileUseCase = useInjectableProvider('updateAvatarProfileUseCase')

  const mutationFn = throwLeft(updateAvatarProfileUseCase.execute)

  const { mutateAsync, isLoading } = useMutation({
    mutationFn,
    onSuccess(_, { userId }) {
      toast.success('Foto de perfil do usuário atualizado com sucesso')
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

  return { updateAvatarProfile: mutateAsync, isLoading }
}
