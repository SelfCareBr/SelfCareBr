import { GetStorage, HttpClient, HttpRequest, HttpResponse } from '@frontend/common/protocols'
import { AccountTokenSchema } from '@frontend/common/types'

export class AuthorizeHttpClientDecorator implements HttpClient {
  constructor(
    private readonly getStorage: GetStorage,
    private readonly httpClient: HttpClient,
    private readonly getKey: () => Promise<string>
  ) {}

  async request<R, E>(data: HttpRequest): Promise<HttpResponse<R, E>> {
    const accountKey = await this.getKey()
    const account = this.getStorage.get<AccountTokenSchema>(accountKey)
    if (account) {
      Object.assign(data, {
        headers: Object.assign(data.headers || {}, {
          'x-access-token': account.accessToken,
        }),
      })
    }
    const httpResponse = await this.httpClient.request<R, E>(data)
    return httpResponse
  }
}
