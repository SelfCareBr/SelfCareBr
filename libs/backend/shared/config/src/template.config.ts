import * as path from 'node:path'

import { NodeEnvTypes } from './node.config'

export const templateConfig = {
  handlebars: {
    folder:
      process.env.NODE_ENV === NodeEnvTypes.PRODUCTION
        ? path.resolve('views', 'templates')
        : path.resolve('libs', 'backend', 'shared', 'views', 'src', 'templates'),
  },
}
