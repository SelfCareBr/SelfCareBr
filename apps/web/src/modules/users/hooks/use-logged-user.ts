import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'

import { useShowUser } from './use-show-user'

export function useLoggedUser() {
  const { account } = useAuth()

  return useShowUser(account?.user.id ?? '')
}
