import { HttpResponse, HttpStatusCode, SuccessHttpResponse } from '@frontend/common/protocols'
import { ApiError, ApiSuccess } from '@frontend/common/types'

import { Either, left, right } from '@shared/contracts'

export function handleApiResponse<R, E>(
  response: HttpResponse<ApiSuccess<R>, ApiError<E>>
): Either<E | NoResponseError | UnexpectedError | InternalServerError | RouteNotFoundError, R> {
  if (isSuccessResponse(response)) {
    return right(response.body.success)
  }

  if (isNoResponseError(response.statusCode)) return left(new NoResponseError())

  if (isInternalServerError(response.statusCode)) return left(new InternalServerError())

  if (isRouteNotFoundError(response.statusCode)) return left(new RouteNotFoundError())

  if (isApiErrorResponse(response)) {
    return left(response.body.error)
  }

  return left(new UnexpectedError())
}

function isSuccessResponse(response: HttpResponse): response is SuccessHttpResponse {
  return response.statusCode.toString()[0] === '2'
}

function isApiErrorResponse<R, E>(
  response: HttpResponse<R, E>
): response is {
  statusCode: Exclude<HttpStatusCode, 200 | 201>
  body: E
} {
  if (!response.body) return false
  return typeof response.body === 'object' && 'error' in response.body
}

function isInternalServerError(code: number) {
  return code.toString()[0] === '5'
}

function isNoResponseError(code: number) {
  return code === HttpStatusCode.noResponse
}

function isRouteNotFoundError(code: number) {
  return HttpStatusCode.notFound === code
}

export class InternalServerError extends Error {
  constructor() {
    super('Um erro inesperado aconteceu! Tente novamente!')
    this.name = 'InternalServerError'
  }
}

export class NoResponseError extends Error {
  constructor() {
    super('Falha ao fazer requisição.\nVerifique sua conexão ou tente novamente mais tarde.')
    this.name = 'NoResponseError'
  }
}

export class RouteNotFoundError extends Error {
  constructor() {
    super('Rota de requisição não encontrada.')
    this.name = 'RouteNotFoundError'
  }
}

export class UnexpectedError extends Error {
  constructor() {
    super('Algo de errado aconteceu. Tente novamente.')
    this.name = 'UnexpectedError'
  }
}
