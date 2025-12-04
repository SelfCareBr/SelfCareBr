import { RouteObject } from 'react-router-dom'

import { adminRoutes } from '@/app/admin/routes/admin.routes'
import { profileRoutes } from '@/app/profile/routes/profile.routes'
import { psychologistsRoutes } from '@/app/psychologists/routes/psychologists.routes'

import { PlatformWrapper } from '../wrappers/platform.wrapper'

export const platformRoutes: RouteObject = {
  element: <PlatformWrapper />,
  children: [psychologistsRoutes, adminRoutes, profileRoutes],
}
