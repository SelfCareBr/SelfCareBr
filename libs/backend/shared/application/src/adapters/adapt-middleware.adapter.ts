import { InternalServerError } from '@backend/shared/errors'
import { NextFunction, Request, Response } from 'express'

import { Middleware, User } from '../contracts'

export const adaptMiddleware = (middleware: Middleware) => {
  return async (request: Request & { user?: User }, response: Response, next: NextFunction) => {
    try {
      const requestData = {
        accessToken: request.headers?.['x-access-token'],
        file: (request as any).file,
        ip: request.ip,
        originalUrl: request.originalUrl,
        body: request.body,
        user: request?.user,
      }

      const httpResponse = (await middleware.handle(requestData, request.body)) as any

      if (httpResponse.statusCode === 200) {
        Object.assign(request, httpResponse.data)

        return next()
      }

      return response.status(httpResponse.statusCode).json({
        error: httpResponse.data,
      })
    } catch (error) {
      // eslint-disable-next-line no-console
      console.log(error)
      return response.status(500).json({
        error: new InternalServerError(),
      })
    }
  }
}
