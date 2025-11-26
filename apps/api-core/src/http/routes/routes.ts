import { appConfig } from '@backend/shared/config'
import { Express, Router } from 'express'

import { usersRoutes } from './users.routes'

export default (app: Express): void => {
  const router = Router()
  app.use(appConfig.api.baseUrl, router)

  router.use('/users', usersRoutes)
  // Temporary alias to standardize naming as "users"
  router.use('/users', usersRoutes)
}
