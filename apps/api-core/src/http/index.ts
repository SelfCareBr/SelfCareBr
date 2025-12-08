/* eslint-disable no-console */

import { appConfig } from '@backend/shared/config'

import { app } from './app'

app.listen(appConfig.api.port, appConfig.api.host, () =>
  console.log(
    `[${appConfig.node.env.toUpperCase()}] Server running at http://${appConfig.api.host}:${
      appConfig.api.port
    }`
  )
)
