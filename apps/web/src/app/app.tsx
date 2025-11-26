import '@assets/styles/styles.css'
import '@assets/styles/day-picker-styles.css'

import { QueryClient, QueryClientProvider } from 'react-query'
import { Toaster } from 'sonner'

import { AuthenticationProvider } from '@/modules/auth/presentation/contexts/authentication-context'
import { cacheConfig } from '@/modules/shared/core/config/cache.config'
import { WatchAccountSessionExpired } from '@/modules/shared/presentation/components/watch-account-session-expired'
import { InjectableProvider } from '@/modules/shared/presentation/contexts/injectable-provider.context'

import { AppRouter } from './app.router'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: cacheConfig.staleTime,
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
})

export function App() {
  return (
    <InjectableProvider>
      <AuthenticationProvider>
        <WatchAccountSessionExpired />

        <QueryClientProvider client={queryClient}>
          <AppRouter />

          <Toaster />
        </QueryClientProvider>
      </AuthenticationProvider>
    </InjectableProvider>
  )
}

export default App
