import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'

import { useShowUser } from './use-show-user'

export function useLoggedUser() {
  const { account } = useAuth()

  const userId = account?.type === 'user' ? account.user.id : ''

  return useShowUser(userId, { enabled: account?.type === 'user' && !!userId })
}
