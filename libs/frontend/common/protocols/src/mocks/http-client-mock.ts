import { faker } from '@faker-js/faker'

import {
  ErrorHttpResponse,
  HttpClient,
  HttpRequest,
  HttpResponse,
  HttpStatusCode,
  SuccessHttpResponse,
} from '../lib'

export const mockHttpRequest = (): HttpRequest => ({
  url: faker.internet.url(),
  method: faker.helpers.arrayElement(['get', 'post', 'put', 'delete']),
  body: { [faker.lorem.word()]: faker.lorem.word() },
  headers: { [faker.lorem.word()]: faker.lorem.word() },
})

export const mockSuccessHttpResponse = <R = unknown>(
  response?: Partial<SuccessHttpResponse<R>>
): SuccessHttpResponse<R> => ({
  statusCode: faker.helpers.arrayElement(
    Object.values([HttpStatusCode.ok, HttpStatusCode.created])
  ),
  body: { success: { [faker.lorem.word()]: faker.lorem.word() } } as R,
  ...response,
})

export const mockErrorHttpResponse = <E = unknown>(
  response?: Partial<ErrorHttpResponse<E>>
): ErrorHttpResponse<E> => ({
  statusCode: faker.helpers.arrayElement(
    Object.values([
      HttpStatusCode.badRequest,
      HttpStatusCode.forbidden,
      HttpStatusCode.serverError,
      HttpStatusCode.tooManyRequests,
      HttpStatusCode.unauthorized,
      HttpStatusCode.unprocessableEntity,
    ])
  ),
  body: { error: { [faker.lorem.word()]: faker.lorem.word() } } as E,
  ...response,
})

export class HttpClientSpy implements HttpClient {
  url?: string
  method?: string
  body?: unknown
  params?: unknown
  query?: unknown
  headers?: Record<string, unknown>

  async request<R = unknown, E = unknown>(data: HttpRequest): Promise<HttpResponse<R, E>> {
    this.url = data.url
    this.method = data.method
    this.body = data.body
    this.params = data.params
    this.query = data.query
    this.headers = data.headers
    return faker.helpers.arrayElement([mockSuccessHttpResponse<R>(), mockErrorHttpResponse<E>()])
  }
}
