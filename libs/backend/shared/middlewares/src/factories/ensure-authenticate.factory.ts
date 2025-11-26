import { Middleware } from '@backend/shared/application'

import { EnsureAuthenticatedMiddleware, UserType } from '../middlewares/ensure-authenticated'

export function makeEnsureAuthenticatedMiddleware(usersType: UserType[]): Middleware {
  return new EnsureAuthenticatedMiddleware(usersType)
}
