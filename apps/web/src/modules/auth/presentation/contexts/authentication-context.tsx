import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'

import { useInjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'
import { setAccessToken } from '@/modules/shared/services/apiClient'
import { authService } from '@/modules/shared/services/authService'
import { makeShowUserUseCase } from '@/modules/users/use-cases/show-user/show-user-use-case.factory'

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

      // Normalize minimal payloads: ensure 'type' is present
      const normalizedAccount: AccountModel = (() => {
        const acc: any = { ...account }
        if (!acc.type) {
          if (acc.user && !acc.psychologist) acc.type = 'user'
          if (acc.psychologist && !acc.user) acc.type = 'psychologist'
        }
        return acc
      })()

      accountStorageAdapter.set(accountKey, normalizedAccount)
      setAccount(normalizedAccount)
      setAccessToken(normalizedAccount.accessToken)

      // Normalize account after password reset when backend returns minimal payload
      const isUserAccount = (acc: any) =>
        acc?.type === 'user' || (!!acc?.user && !acc?.psychologist)
      const hasUserId = Boolean((normalizedAccount as any)?.user?.id)
      const lacksUserData = isUserAccount(normalizedAccount) && !hasUserId
      if (lacksUserData) {
        try {
          const me = await authService.me()
          if (me?.id) {
            const showUser = makeShowUserUseCase()
            const result = await showUser.execute({ userId: me.id })
            if (result.isRight()) {
              const normalized: AccountModel = {
                type: 'user',
                accessToken: normalizedAccount.accessToken,
                refreshToken: normalizedAccount.refreshToken,
                user: {
                  id: result.value.id,
                  name: result.value.name,
                  avatar: result.value.avatar,
                  cpf: result.value.cpf,
                  phone: result.value.phone,
                  email: result.value.email,
                  createdAt: result.value.createdAt,
                },
              }
              accountStorageAdapter.set(accountKey, normalized)
              setAccount(normalized)
            }
          }
        } catch {
          // ignore normalization failure; UI will handle missing data
        }
      }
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
      const stored = accountStorageAdapter.get(accountKey) as AccountModel | null
      const normalizedStored: AccountModel | null = stored
        ? ({
            ...(stored as any),
            type:
              (stored as any).type ??
              ((stored as any).user && !(stored as any).psychologist
                ? 'user'
                : (stored as any).psychologist && !(stored as any).user
                  ? 'psychologist'
                  : undefined),
          } as AccountModel)
        : null

      setAccount(normalizedStored ?? null)
      setAccessToken(normalizedStored?.accessToken ?? undefined)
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
