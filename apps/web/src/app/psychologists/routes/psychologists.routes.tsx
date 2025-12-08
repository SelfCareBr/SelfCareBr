import { RouteObject } from 'react-router-dom'

import { PsychologistAgendaScreen } from '../pages/psychologist-agenda.screen'
import { PsychologistAvailabilityScreen } from '../pages/psychologist-availability.screen'
import { PsychologistProfileScreen } from '../pages/psychologist-profile.screen'
import { PsychologistsCatalogScreen } from '../pages/psychologists-catalog.screen'

export const psychologistsRoutes: RouteObject = {
  path: 'psicologos',
  children: [
    {
      path: 'minhas-consultas',
      Component: PsychologistAgendaScreen,
      handle: {
        searchBarConfig: {
          title: 'Minhas consultas',
          hidden: true,
        },
      },
    },
    {
      path: 'disponibilidade',
      Component: PsychologistAvailabilityScreen,
      handle: {
        searchBarConfig: {
          title: 'Minha disponibilidade',
          hidden: true,
        },
      },
    },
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
