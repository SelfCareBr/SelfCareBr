import { throwLeft } from '@frontend/common/utils'
import { useMutation, useQueryClient } from 'react-query'

import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

import { UpdatePsychologistProfileAvatarUseCaseInput } from '../use-cases/update-psychologist-profile-avatar/update-psychologist-profile-avatar-use-case.interface'

type Input = UpdatePsychologistProfileAvatarUseCaseInput & { psychologistId: string }

export function useUpdatePsychologistProfileAvatar() {
  const queryClient = useQueryClient()
  const updatePsychologistProfileAvatarUseCase = useInjectableProvider(
    'updatePsychologistProfileAvatarUseCase'
  )

  const mutationFn = throwLeft(updatePsychologistProfileAvatarUseCase.execute)

  const { mutateAsync, isLoading } = useMutation({
    mutationFn: ({ psychologistId: _psychologistId, ...input }: Input) => mutationFn(input),
    onSuccess(_, { psychologistId }) {
      toast.success('Foto de perfil atualizada com sucesso')
      queryClient.invalidateQueries({
        queryKey: [cacheConfig.keys.showPsychologist, psychologistId],
      })
      queryClient.invalidateQueries({
        queryKey: [cacheConfig.keys.listPsychologists],
      })
    },
    onError(error) {
      toast.error((error as Error).message)
    },
  })

  return { updatePsychologistProfileAvatar: mutateAsync, isLoading }
}
