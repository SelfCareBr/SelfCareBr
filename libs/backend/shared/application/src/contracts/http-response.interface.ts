import { AppError, InternalServerError } from '@backend/shared/errors'

export type HttpResponse<T = any> = {
  statusCode: number
  data: T
}

export const ok = <T = any>(data: T): HttpResponse<T> => ({
  statusCode: 200,
  data,
})

export const created = <T = any>(data: T): HttpResponse<T> => ({
  statusCode: 201,
  data,
})

export const badRequest = (error: AppError): HttpResponse<AppError> => ({
  statusCode: 400,
  data: error,
})

export const unauthorized = (error: AppError): HttpResponse<AppError> => ({
  statusCode: 401,
  data: error,
})

export const forbidden = (error: AppError): HttpResponse<AppError> => ({
  statusCode: 403,
  data: error,
})

export const unprocessableEntity = (error: AppError): HttpResponse<AppError> => ({
  statusCode: 422,
  data: error,
})

export const tooManyRequests = (error: AppError): HttpResponse<AppError> => ({
  statusCode: 429,
  data: error,
})

export const serverError = (): HttpResponse<AppError> => ({
  statusCode: 500,
  data: new InternalServerError(),
})
