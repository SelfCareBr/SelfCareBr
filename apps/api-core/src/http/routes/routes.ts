import { appConfig } from '@backend/shared/config'
import { Express, Router } from 'express'

import { consultationsRoutes } from './consultations.routes'
import { psychologistsRoutes } from './psychologists.routes'
import { usersRoutes } from './users.routes'

export default (app: Express): void => {
  const router = Router()
  app.use(appConfig.api.baseUrl, router)

  router.use('/users', usersRoutes)
  router.use('/psychologists', psychologistsRoutes)
  router.use('/consultations', consultationsRoutes)
}
