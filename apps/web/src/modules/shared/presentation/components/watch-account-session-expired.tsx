import { useEffect } from 'react'

import { AccountEventsPubSub } from '@frontend/common/helpers/account-events-pub-sub'

import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'

export function WatchAccountSessionExpired() {
  const { signOut } = useAuth()

  useEffect(() => {
    AccountEventsPubSub.getInstance().onSessionExpired(() => {
      signOut()
    })
  }, [signOut])

  return null
}
