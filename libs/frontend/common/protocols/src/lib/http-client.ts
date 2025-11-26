import { EnumType } from '@frontend/common/types'

export type HttpRequest = {
  url: string
  method: HttpMethod
  body?: unknown
  headers?: Record<string, unknown>
  params?: Record<string, unknown>
  query?: unknown
}

export interface HttpClient {
  request: <R = unknown, E = unknown>(data: HttpRequest) => Promise<HttpResponse<R, E>>
}

export type HttpMethod = 'post' | 'get' | 'put' | 'delete' | 'patch'

export const HttpStatusCode = {
  noResponse: 0,
  ok: 200,
  created: 201,
  badRequest: 400,
  unauthorized: 401,
  forbidden: 403,
  notFound: 404,
  unprocessableEntity: 422,
  tooManyRequests: 429,
  serverError: 500,
} as const

export type HttpStatusCode = EnumType<typeof HttpStatusCode>

export type SuccessHttpResponse<R = unknown> = {
  statusCode: 200 | 201
  body: R
}

export type ErrorHttpResponse<E = unknown> = {
  statusCode: Exclude<HttpStatusCode, 200 | 201>
  body: E | Record<string, unknown> | undefined
}

export type HttpResponse<R = unknown, E = unknown> = SuccessHttpResponse<R> | ErrorHttpResponse<E>
