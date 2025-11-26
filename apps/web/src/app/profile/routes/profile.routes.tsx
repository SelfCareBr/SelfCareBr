import { RouteObject } from 'react-router-dom'

import { ProfileScreen } from '../pages/profile.screen'

export const profileRoutes: RouteObject = {
  path: 'perfil',
  children: [
    {
      index: true,
      Component: ProfileScreen,
      handle: {
        searchBarConfig: {
          title: 'Perfil',
        },
      },
    },
  ],
}
