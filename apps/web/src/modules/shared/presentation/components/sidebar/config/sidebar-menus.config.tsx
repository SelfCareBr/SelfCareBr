import { ReactNode } from 'react'

import { Coffee, Users } from '@frontend/web/ui'

export type SideBarMenuConfig = {
  title: string
  path: string
  icon?: ReactNode
  isActive?: (currentPath: string) => boolean
  submenus?: SideBarMenuConfig[]
}

export const sidebarMenusConfig: SideBarMenuConfig[] = [
  {
    title: 'Psicólogos',
    icon: <Users />,
    path: '/psicologos',
    isActive: (location: string) => location.includes('psicologos'),
  },
  {
    title: 'Minhas consultas',
    path: '/psicologos/minhas-consultas',
    isActive: (location: string) => location.includes('psicologos/minhas-consultas'),
  },
]
