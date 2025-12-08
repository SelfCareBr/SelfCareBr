import {
  makeConfirmPsychologistAuthenticateController,
  makeSigninPsychologistAuthenticateController,
  makeSignupPsychologistController,
  makeDeletePsychologistController,
  makePsychologistForgotConfirmController,
  makePsychologistForgotVerifyController,
  makeForgotPsychologistPasswordController,
  makeListPsychologistsController,
  makeRefreshPsychologistTokenController,
  makeShowPsychologistController,
  makeUpdatePsychologistController,
  makeUpdatePsychologistProfileAvatarController,
  makeUpdatePsychologistProfilePasswordController,
  makeUpdatePsychologistAvailabilitiesController,
  makeRequestWithdrawController,
  makeGetWalletController,
  makeCreatePsychologistReviewController,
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

const psychologistsRoutes = Router()

psychologistsRoutes.get(
  '/',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.PSYCHOLOGIST, UserType.USER])),
  adaptExpressRoute(makeListPsychologistsController())
)

psychologistsRoutes.post(
  '/',
  adaptMiddleware(makeUnauthenticatedRateLimiterMiddleware()),
  uploadImagesMiddleware({ singleField: 'avatarFile' }),
  adaptExpressRoute(makeSignupPsychologistController())
)

psychologistsRoutes.put(
  '/:psychologistId',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.PSYCHOLOGIST])),
  uploadImagesMiddleware({ singleField: 'avatarFile' }),
  adaptExpressRoute(makeUpdatePsychologistController())
)

psychologistsRoutes.put(
  '/:psychologistId/availabilities',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.PSYCHOLOGIST])),
  adaptExpressRoute(makeUpdatePsychologistAvailabilitiesController())
)

psychologistsRoutes.delete(
  '/:psychologistId',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.PSYCHOLOGIST])),
  adaptExpressRoute(makeDeletePsychologistController())
)

psychologistsRoutes.post(
  '/signin',
  adaptMiddleware(makeUnauthenticatedRateLimiterMiddleware()),
  adaptExpressRoute(makeSigninPsychologistAuthenticateController())
)

psychologistsRoutes.post(
  '/confirm-signin',
  adaptMiddleware(makeUnauthenticatedRateLimiterMiddleware()),
  adaptExpressRoute(makeConfirmPsychologistAuthenticateController())
)

psychologistsRoutes.post(
  '/refresh-token',
  adaptMiddleware(makeUnauthenticatedRateLimiterMiddleware()),
  adaptExpressRoute(makeRefreshPsychologistTokenController())
)

psychologistsRoutes.patch(
  '/profile/avatar',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.PSYCHOLOGIST])),
  uploadImagesMiddleware({ singleField: 'avatar' }),
  adaptExpressRoute(makeUpdatePsychologistProfileAvatarController())
)

psychologistsRoutes.patch(
  '/profile/password',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.PSYCHOLOGIST])),
  adaptExpressRoute(makeUpdatePsychologistProfilePasswordController())
)

psychologistsRoutes.get(
  '/wallet',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.PSYCHOLOGIST])),
  adaptExpressRoute(makeGetWalletController('psychologist'))
)

psychologistsRoutes.get(
  '/:psychologistId',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.PSYCHOLOGIST, UserType.USER])),
  adaptExpressRoute(makeShowPsychologistController())
)

psychologistsRoutes.post(
  '/:psychologistId/reviews',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.USER])),
  adaptExpressRoute(makeCreatePsychologistReviewController())
)

psychologistsRoutes.post(
  '/forgot',
  adaptMiddleware(makeUnauthenticatedRateLimiterMiddleware()),
  adaptExpressRoute(makeForgotPsychologistPasswordController())
)

psychologistsRoutes.post(
  '/forgot-confirm',
  adaptMiddleware(makeUnauthenticatedRateLimiterMiddleware()),
  adaptExpressRoute(makePsychologistForgotConfirmController())
)

psychologistsRoutes.post(
  '/forgot-verify',
  adaptMiddleware(makeUnauthenticatedRateLimiterMiddleware()),
  adaptExpressRoute(makePsychologistForgotVerifyController())
)

psychologistsRoutes.post(
  '/withdraw',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.PSYCHOLOGIST])),
  adaptExpressRoute(makeRequestWithdrawController('psychologist'))
)

export { psychologistsRoutes }
