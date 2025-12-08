import { useEffect, useState } from 'react'

import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'
import { authService } from '@/modules/shared/services/authService'

import { useShowUser } from './use-show-user'

export function useLoggedUser() {
  const { account } = useAuth()

  const [resolvedUserId, setResolvedUserId] = useState<string>('')

  useEffect(() => {
    let isMounted = true
    async function resolve() {
      if (account?.type === 'user') {
        if (account.user?.id) {
          if (isMounted) setResolvedUserId(account.user.id)
        } else {
          try {
            const me = await authService.me()
            if (me?.id && isMounted) setResolvedUserId(me.id)
          } catch {
            if (isMounted) setResolvedUserId('')
          }
        }
      } else {
        if (isMounted) setResolvedUserId('')
      }
    }
    resolve()
    return () => {
      isMounted = false
    }
  }, [account?.type, account && 'user' in account ? account.user?.id : undefined])

  return useShowUser(resolvedUserId, {
    enabled: account?.type === 'user' && !!resolvedUserId,
  })
}
