import React from 'react'

import { Coffee, CrumbProps, makePathCrumbElement } from '@frontend/web/ui'
import { Navigate, RouteObject } from 'react-router-dom'

import BreadcrumbsWrapper from '@/app/platform/wrappers/breadcrumbs.wrapper'
import { UserInformationsList } from '@/modules/admin/components/user-informations-list/user-informations-list'
import { UserPermissionsList } from '@/modules/admin/components/user-permissions-list/user-permissions-list'

import { UserToolsScreen } from '../pages/user-tools/user-tools.screen'
import { UserScreen } from '../pages/user/user.screen'
import { UserScreenCrumb } from '../pages/user/user.screen.crumb'
import { UsersListScreen } from '../pages/users-list/users-list.screen'

export const adminRoutes: RouteObject = {
  path: 'administracao',
  handle: {
    crumb: makePathCrumbElement('Administração', { icon: <Coffee /> }),
  },
  element: <BreadcrumbsWrapper />,
  children: [
    {
      index: true,
      Component: UsersListScreen,
      handle: {
        searchBarConfig: {
          title: 'Usuários',
        },
        permissionCriteria: {
          module: 'requestPermissions',
          resource: 'users',
          actions: ['read'],
        },
      },
    },
    {
      path: 'ferramentas',
      Component: UserToolsScreen,
      handle: {
        searchBarConfig: {
          title: 'Ferramentas',
        },
        permissionCriteria: {
          module: 'registerPermissions',
          resource: 'users',
          actions: ['read'],
        },
      },
    },
    {
      path: ':userId',
      handle: {
        crumb: (props: CrumbProps) => <UserScreenCrumb {...props} />,
      },
      children: [
        {
          Component: UserScreen,
          handle: {
            searchBarConfig: {
              title: 'Usuário',
            },
            permissionCriteria: {
              module: 'registerPermissions',
              resource: 'users',
              actions: ['read'],
            },
          },
          children: [
            { index: true, element: <Navigate to="informacoes" replace /> },

            { index: true, path: 'informacoes', element: <UserInformationsList /> },

            { index: true, path: 'permissoes', element: <UserPermissionsList /> },
          ],
        },
      ],
    },
  ],
}
