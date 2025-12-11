import { RouteObject } from 'react-router-dom'

import { ProfileIndexScreen } from '../pages/profile-index.screen'

export const profileRoutes: RouteObject = {
  path: 'perfil',
  children: [
    {
      index: true,
      Component: ProfileIndexScreen,
      handle: {
        searchBarConfig: {
          title: 'Perfil',
        },
      },
    },
  ],
}
