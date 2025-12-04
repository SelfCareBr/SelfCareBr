import {
  makeCancelConsultationController,
  makeCompleteConsultationController,
  makeScheduleConsultationController,
} from '@backend/modules'
import { adaptExpressRoute, adaptMiddleware } from '@backend/shared/application'
import {
  makeAuthenticatedRateLimiterMiddleware,
  makeEnsureAuthenticatedMiddleware,
  UserType,
} from '@backend/shared/middlewares'
import { Router } from 'express'

export const consultationsRoutes = Router()

consultationsRoutes.post(
  '/',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.USER])),
  adaptExpressRoute(makeScheduleConsultationController())
)

consultationsRoutes.patch(
  '/:consultationId/cancel',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.USER, UserType.PSYCHOLOGIST])),
  adaptExpressRoute(makeCancelConsultationController())
)

consultationsRoutes.patch(
  '/:consultationId/complete',
  adaptMiddleware(makeAuthenticatedRateLimiterMiddleware()),
  adaptMiddleware(makeEnsureAuthenticatedMiddleware([UserType.PSYCHOLOGIST])),
  adaptExpressRoute(makeCompleteConsultationController())
)
