import { AccountEventsPubSub } from '@frontend/common/helpers/account-events-pub-sub'
import {
  GetStorage,
  HttpClient,
  HttpRequest,
  HttpResponse,
  HttpStatusCode,
  SetStorage,
} from '@frontend/common/protocols'
import { AccountTokenSchema } from '@frontend/common/types'
import { sleep } from '@frontend/common/utils'
import { Mutex } from 'async-mutex'

import { Either, left, right } from '@shared/contracts'

export const mutex = new Mutex()

export const REFRESH_TOKEN_MAX_ATTEMPTS = 3
export const REFRESH_TOKEN_RETRY_DELAY = 100

export interface RefreshTokenServiceInterface {
  execute: (refreshToken: string) => Promise<Either<Error, AccountTokenSchema>>
}

export type RefreshTokenDecoratorProps = {
  storage: GetStorage & SetStorage
  httpClient: HttpClient
  refreshAccountTokenService: RefreshTokenServiceInterface
  accountEventPubSub: AccountEventsPubSub
  getKey: () => Promise<string>
}

export class RefreshTokenDecorator {
  private readonly httpClient: HttpClient
  private readonly storage: GetStorage & SetStorage
  private readonly refreshAccountTokenService: RefreshTokenServiceInterface
  private readonly accountEventPubSub: AccountEventsPubSub
  private readonly getKey: () => Promise<string>

  constructor({
    storage,
    httpClient,
    refreshAccountTokenService,
    accountEventPubSub,
    getKey,
  }: RefreshTokenDecoratorProps) {
    this.storage = storage
    this.httpClient = httpClient
    this.refreshAccountTokenService = refreshAccountTokenService
    this.accountEventPubSub = accountEventPubSub
    this.getKey = getKey
  }

  public readonly request = async <R, E>(request: HttpRequest): Promise<HttpResponse<R, E>> => {
    await mutex.waitForUnlock()

    const httpResponse = await this.httpClient.request<R, E>(request)

    if (httpResponse.statusCode !== HttpStatusCode.unauthorized) return httpResponse

    const accountKey = await this.getKey()

    const account = this.storage.get<AccountTokenSchema>(accountKey)

    if (!account) return httpResponse

    if (mutex.isLocked()) {
      await mutex.waitForUnlock()
      return this.httpClient.request(request)
    }

    const release = await mutex.acquire()

    const refreshResult = await retry(
      () => this.refreshAccountTokenService.execute(account.refreshToken),
      {
        attempt: 1,
        maxAttempts: REFRESH_TOKEN_MAX_ATTEMPTS,
        delay: REFRESH_TOKEN_RETRY_DELAY,
      }
    )

    if (refreshResult.isLeft()) {
      this.accountEventPubSub.emit('sessionExpired')
      release()
      return httpResponse
    }

    account.accessToken = refreshResult.value.accessToken
    account.refreshToken = refreshResult.value.refreshToken

    this.storage.set(accountKey, account)

    release()

    return this.httpClient.request(request)
  }
}

type RetryOptions = {
  attempt: number
  maxAttempts: number
  delay: number
}

const retry = async (
  fn: () => ReturnType<RefreshTokenServiceInterface['execute']>,
  { attempt, maxAttempts, delay }: RetryOptions
): Promise<Either<null, AccountTokenSchema>> => {
  if (attempt > maxAttempts) return left(null)

  const result = await fn()

  if (result.isRight()) return right(result.value)

  await sleep(delay * attempt)

  return retry(fn, { attempt: attempt + 1, maxAttempts, delay })
}
