import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'

import { useShowPsychologist } from './use-show-psychologist'

export function useLoggedPsychologist() {
  const { account } = useAuth()

  const psychologistId = account?.type === 'psychologist' ? account.psychologist.id : ''

  return useShowPsychologist(psychologistId, {
    enabled: account?.type === 'psychologist' && Boolean(psychologistId),
  })
}
