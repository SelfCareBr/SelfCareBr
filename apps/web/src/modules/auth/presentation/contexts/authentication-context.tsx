import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'

import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

import { getAccountKey } from '../../core/utils/get-account-gey'
import type { AccountModel } from '../../models/account.model'

type AuthenticationProps = {
  signIn: (account: AccountModel) => Promise<void>
  signOut: () => Promise<void>
  account: AccountModel | null | undefined
  isLoading: boolean
}

export const AuthenticationContext = createContext({} as AuthenticationProps)

export const AuthenticationProvider = ({ children }: PropsWithChildren) => {
  const accountStorageAdapter = useInjectableProvider('accountStorageAdapter')
  const [account, setAccount] = useState<AccountModel | null | undefined>(undefined)
  const isLoading = account === undefined

  const signIn = useCallback(
    async (account: AccountModel) => {
      const accountKey = await getAccountKey()

      accountStorageAdapter.set(accountKey, account)
      setAccount(account)
    },
    [accountStorageAdapter]
  )

  const signOut = useCallback(async () => {
    const accountKey = await getAccountKey()
    accountStorageAdapter.remove(accountKey)
    setAccount(null)
  }, [accountStorageAdapter])

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-extra-semi
    ;(async () => {
      const accountKey = await getAccountKey()
      const storedAccount = accountStorageAdapter.get(accountKey) as AccountModel | null

      setAccount(storedAccount ?? null)
    })()
  }, [accountStorageAdapter])

  return (
    <AuthenticationContext.Provider value={{ account, isLoading, signIn, signOut }}>
      {children}
    </AuthenticationContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthenticationContext)
}
