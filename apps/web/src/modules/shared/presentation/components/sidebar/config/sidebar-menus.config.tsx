import { ReactNode } from 'react'

import { Home, Users } from '@frontend/web/ui'

export type SideBarMenuConfig = {
  title: string
  path: string
  icon?: ReactNode
  isActive?: (currentPath: string) => boolean
  submenus?: SideBarMenuConfig[]
}

export const sidebarMenusConfig: SideBarMenuConfig[] = [
  {
    title: 'Principal',
    icon: <Home />,
    path: '/psicologos',
    isActive: (location: string) => location.includes('psicologos'),
  },
]
