import { throwLeft } from '@frontend/common/utils'
import { useMutation } from 'react-query'

import { toast } from '@/modules/shared/core/utils/toast.util'
import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

type Input = {
  consultationId: string
}

export function useConsultationCallLink() {
  const getConsultationCallLinkUseCase = useInjectableProvider('getConsultationCallLinkUseCase')

  const execute = throwLeft(getConsultationCallLinkUseCase.execute)

  const { mutateAsync, isLoading } = useMutation({
    mutationFn: ({ consultationId }: Input) => execute({ consultationId }),
    onError(error) {
      toast.error((error as Error).message)
    },
  })

  const openCallLink = async (consultationId: string) => {
    const data = await mutateAsync({ consultationId })
    window.open(data.meetingUrl, '_blank', 'noopener,noreferrer')
    return data
  }

  return {
    fetchCallLink: (data: Input) => mutateAsync(data),
    openCallLink,
    isLoading,
  }
}
