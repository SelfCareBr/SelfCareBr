import { useCallback, useEffect, useRef } from 'react'

import { useQueryClient } from 'react-query'

import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'

export function useHandleUserSignOut() {
  const queryClient = useQueryClient()

  const previousAccount = useRef<ReturnType<typeof useAuth>['account']>(null)

  const { account } = useAuth()

  const handleSignOut = useCallback(() => {
    queryClient.clear()
    queryClient.removeQueries()
  }, [queryClient])

  useEffect(() => {
    if (previousAccount.current && !account) {
      handleSignOut()
    }

    if (JSON.stringify(account) !== JSON.stringify(previousAccount.current)) {
      previousAccount.current = account
    }
  }, [account, handleSignOut])
}
