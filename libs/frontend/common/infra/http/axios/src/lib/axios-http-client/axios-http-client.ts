import { HttpClient, HttpRequest, HttpResponse, HttpStatusCode } from '@frontend/common/protocols'
import axios, { AxiosResponse, RawAxiosRequestHeaders, isAxiosError } from 'axios'

export class AxiosHttpClient implements HttpClient {
  async request<R, E>({
    params = {},
    method,
    url,
    body,
    headers,
    query,
  }: HttpRequest): Promise<HttpResponse<R, E>> {
    let axiosResponse: AxiosResponse | undefined

    const parsedUrl = url.replace(/:([a-zA-Z]+)/g, (match, group) => {
      if (!params[group]) throw new Error(`Unable to find value for ${match} param`)

      return `${params[group]}`
    })

    try {
      axiosResponse = await axios.request({
        url: parsedUrl,
        method: method,
        data: body,
        params: query,
        headers: headers as RawAxiosRequestHeaders,
      })
    } catch (error) {
      if (isAxiosError(error)) {
        axiosResponse = error.response
      }
    }

    return {
      statusCode: (axiosResponse?.status ?? HttpStatusCode.noResponse) as HttpStatusCode,
      body: axiosResponse?.data ?? {},
    }
  }
}
