import { Suspense } from 'react'

import { Navigate, Outlet } from 'react-router-dom'

import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'
import { Header } from '@/modules/shared/presentation/components/header.layout'
import { SideBarComponent } from '@/modules/shared/presentation/components/sidebar/sidebar.layout'
import { SearchBarProvider } from '@/modules/shared/presentation/contexts/search-bar.context'
import { useHandleUserSignOut } from '@/modules/shared/presentation/hooks/use-handle-user-sign-out'

export function PlatformWrapper() {
  useHandleUserSignOut()

  const { account } = useAuth()

  if (!account) return <Navigate to="/" replace />

  return (
    <SearchBarProvider>
      <div className="flex h-screen w-screen">
        <SideBarComponent />

        <div className="flex flex-1 flex-col overflow-hidden">
          <Header />

          <Suspense fallback={<div className="h-screen w-screen bg-background" />}>
            <Outlet />
          </Suspense>
        </div>
      </div>
    </SearchBarProvider>
  )
}
