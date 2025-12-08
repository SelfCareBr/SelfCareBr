import {
  makeConfirmUserAuthenticateController,
  makeSigninUserAuthenticateController,
  makeSignupUserController,
  makeDeleteUserController,
  makeUserForgotConfirmController,
  makeUserForgotVerifyController,
  makeForgotUserPasswordController,
  makeListUsersController,
  makeRefreshUserTokenController,
  makeShowUserController,
  makeUpdateUserController,
  makeUpdateUserProfileAvatarController,
  makeUpdateUserProfilePasswordController,
  makeRequestWithdrawController,
  makeGetWalletController,
} from '@backend/modules'
import { adaptMiddleware, adaptExpressRoute } from '@backend/shared/application'
import {
  makeAuthenticatedRateLimiterMiddleware,
  makeEnsureAuthenticatedMiddleware,
  makeUnauthenticatedRateLimiterMiddleware,
  uploadImagesMiddleware,
  UserType,
} from '@backend/shared/middlewares'
import { Router } from 'express'

const usersRoutes = Router()

usersRoutes.get(
  '/',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.USER])),
  adaptExpressRoute(makeListUsersController())
)

usersRoutes.post(
  '/',
  adaptMiddleware(makeUnauthenticatedRateLimiterMiddleware()),
  uploadImagesMiddleware({ singleField: 'avatarFile' }),
  adaptExpressRoute(makeSignupUserController())
)

usersRoutes.put(
  '/:userId',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.USER])),
  uploadImagesMiddleware({ singleField: 'avatarFile' }),
  adaptExpressRoute(makeUpdateUserController())
)

usersRoutes.delete(
  '/:userId',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.USER])),
  adaptExpressRoute(makeDeleteUserController())
)

usersRoutes.post(
  '/signin',
  adaptMiddleware(makeUnauthenticatedRateLimiterMiddleware()),
  adaptExpressRoute(makeSigninUserAuthenticateController())
)

usersRoutes.post(
  '/confirm-signin',
  adaptMiddleware(makeUnauthenticatedRateLimiterMiddleware()),
  adaptExpressRoute(makeConfirmUserAuthenticateController())
)

usersRoutes.post(
  '/refresh-token',
  adaptMiddleware(makeUnauthenticatedRateLimiterMiddleware()),
  adaptExpressRoute(makeRefreshUserTokenController())
)

usersRoutes.patch(
  '/profile/avatar',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.USER])),
  uploadImagesMiddleware({ singleField: 'avatar' }),
  adaptExpressRoute(makeUpdateUserProfileAvatarController())
)

usersRoutes.patch(
  '/profile/password',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.USER])),
  adaptExpressRoute(makeUpdateUserProfilePasswordController())
)

usersRoutes.get(
  '/wallet',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.USER])),
  adaptExpressRoute(makeGetWalletController('user'))
)

usersRoutes.get(
  '/:userId',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.USER])),
  adaptExpressRoute(makeShowUserController())
)

usersRoutes.post(
  '/forgot',
  adaptMiddleware(makeUnauthenticatedRateLimiterMiddleware()),
  adaptExpressRoute(makeForgotUserPasswordController())
)

usersRoutes.post(
  '/forgot-confirm',
  adaptMiddleware(makeUnauthenticatedRateLimiterMiddleware()),
  adaptExpressRoute(makeUserForgotConfirmController())
)

usersRoutes.post(
  '/forgot-verify',
  adaptMiddleware(makeUnauthenticatedRateLimiterMiddleware()),
  adaptExpressRoute(makeUserForgotVerifyController())
)

usersRoutes.post(
  '/withdraw',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.USER])),
  adaptExpressRoute(makeRequestWithdrawController('user'))
)

export { usersRoutes }
