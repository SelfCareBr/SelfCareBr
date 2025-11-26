import { AxiosHttpClient } from '@frontend/common/infra/http/axios'

export function makeAxiosHttpClient(): AxiosHttpClient {
  return new AxiosHttpClient()
}
