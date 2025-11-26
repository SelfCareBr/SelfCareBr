import { InternalServerError } from '@backend/shared/errors'
import { Request, RequestHandler, Response } from 'express'

import { Controller, HttpRequest, HttpResponse } from '../contracts'

export const adaptExpressRoute = (controller: Controller): RequestHandler => {
  return async (request: Request, response: Response) => {
    try {
      const httpRequest: HttpRequest = {
        body: request.body,
        headers: request.headers,
        params: request.params,
        query: request.query,
        file: (request as any).file,
        files: (request as any).files,
        ip: request.ip,
        originalUrl: request.originalUrl,
        user: (request as any).user,
      }

      const httpResponse = await controller.handle(httpRequest)

      if (isResponseSuccess(httpResponse)) {
        response.status(httpResponse.statusCode).json({ success: httpResponse.data })
      } else {
        response.status(httpResponse.statusCode).json({ error: httpResponse.data })
      }
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error(error)
      response.status(500).json({
        error: new InternalServerError(),
      })
    }
  }
}

function isResponseSuccess(httpResponse: HttpResponse) {
  return httpResponse.statusCode >= 200 && httpResponse.statusCode < 300
}

// removed external notifications; keep simple console logging for server errors
