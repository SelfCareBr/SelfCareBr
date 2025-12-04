import { RouteObject } from 'react-router-dom'

import { PsychologistsCatalogScreen } from '../pages/psychologists-catalog.screen'
import { PsychologistProfileScreen } from '../pages/psychologist-profile.screen'

export const psychologistsRoutes: RouteObject = {
  path: 'psicologos',
  children: [
    {
      index: true,
      Component: PsychologistsCatalogScreen,
      handle: {
        searchBarConfig: {
          title: 'Psicólogos',
        },
      },
    },
    {
      path: ':psychologistId',
      Component: PsychologistProfileScreen,
      handle: {
        searchBarConfig: {
          title: 'Psicólogo',
          hidden: true,
        },
      },
    },
  ],
}
