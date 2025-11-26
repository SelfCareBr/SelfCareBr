import React from 'react'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'

import { authRoutes } from './auth/routes/auth.routes'
import { platformRoutes } from './platform/routes/platform.routes'

const router = createBrowserRouter([{ path: '/', children: [authRoutes, platformRoutes] }])

export function AppRouter() {
  const { isLoading } = useAuth()

  if (isLoading) return null

  return <RouterProvider router={router} />
}
