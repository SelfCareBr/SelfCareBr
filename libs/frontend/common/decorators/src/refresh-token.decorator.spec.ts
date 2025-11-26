import { faker } from '@faker-js/faker'
import { AccountEventsPubSub } from '@frontend/common/helpers/account-events-pub-sub'
import {
  HttpClientSpy,
  HttpStatusCode,
  mockErrorHttpResponse,
  mockHttpRequest,
  mockSuccessHttpResponse,
} from '@frontend/common/protocols'
import { AccountTokenSchema } from '@frontend/common/types'

import { left, right } from '@shared/contracts'

import { REFRESH_TOKEN_MAX_ATTEMPTS, RefreshTokenDecorator } from './refresh-token.decorator'

const FAKE_KEY = 'fake_key'

const makeSut = () => {
  const storageSpy = {
    get: vi.fn(),
    set: vi.fn(),
  }
  const httpClientSpy = new HttpClientSpy()
  const refreshAccountTokenServiceSpy = {
    execute: vi.fn(),
  }
  const getKey = vi.fn().mockResolvedValue(FAKE_KEY)

  const sut = new RefreshTokenDecorator({
    storage: storageSpy,
    httpClient: httpClientSpy,
    refreshAccountTokenService: refreshAccountTokenServiceSpy,
    accountEventPubSub: AccountEventsPubSub.getInstance(),
    getKey,
  })

  return {
    sut,
    storageSpy,
    httpClientSpy,
    refreshAccountTokenServiceSpy,
    getKey,
  }
}

const mockAccountTokenSchema = (): AccountTokenSchema => ({
  accessToken: faker.string.uuid(),
  refreshToken: faker.string.uuid(),
})

describe(RefreshTokenDecorator.name, () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  test('deve retornar resposta sem aplicar refresh se statusCode não for unauthorized', async () => {
    const { sut, storageSpy, httpClientSpy } = makeSut()

    const expectedResponse = mockErrorHttpResponse({
      statusCode: faker.helpers.arrayElement([
        HttpStatusCode.badRequest,
        HttpStatusCode.forbidden,
        HttpStatusCode.serverError,
        HttpStatusCode.tooManyRequests,
        HttpStatusCode.unprocessableEntity,
      ]),
    })
    vi.spyOn(httpClientSpy, 'request').mockResolvedValue(expectedResponse)

    const result = await sut.request(mockHttpRequest())

    expect(storageSpy.get).not.toHaveBeenCalled()
    expect(result.body).toEqual(expectedResponse.body)
  })

  test(`deve chamar o caso de uso por ${REFRESH_TOKEN_MAX_ATTEMPTS} tentativas`, async () => {
    vi.useFakeTimers()

    const { sut, httpClientSpy, refreshAccountTokenServiceSpy } = makeSut()

    vi.spyOn(httpClientSpy, 'request').mockResolvedValue(
      mockErrorHttpResponse({
        statusCode: HttpStatusCode.unauthorized,
      })
    )

    refreshAccountTokenServiceSpy.execute.mockResolvedValue(left(new Error()))

    sut.request(mockHttpRequest())

    await vi.runAllTimersAsync()

    expect(refreshAccountTokenServiceSpy.execute).toHaveBeenCalledTimes(REFRESH_TOKEN_MAX_ATTEMPTS)
  })

  test('deve emitir "sessionExpired" se refresh token falhar', async () => {
    vi.useFakeTimers()

    const accountEventPubSubEmitSpy = vi.spyOn(AccountEventsPubSub.getInstance(), 'emit')

    const { sut, httpClientSpy, refreshAccountTokenServiceSpy } = makeSut()

    const unauthorizedResponse = mockErrorHttpResponse({
      statusCode: HttpStatusCode.unauthorized,
    })

    vi.spyOn(httpClientSpy, 'request').mockResolvedValue(unauthorizedResponse)
    refreshAccountTokenServiceSpy.execute.mockResolvedValue(left(new Error()))

    sut.request(mockHttpRequest())

    await vi.runAllTimersAsync()

    expect(accountEventPubSubEmitSpy).toHaveBeenCalledWith('sessionExpired')
  })

  test('deve retornar resposta de erro do httpClient quando máximo de tentativas for atingido', async () => {
    vi.useFakeTimers()

    const { sut, httpClientSpy, refreshAccountTokenServiceSpy } = makeSut()

    const unauthorizedResponse = mockErrorHttpResponse({
      statusCode: HttpStatusCode.unauthorized,
    })

    vi.spyOn(httpClientSpy, 'request').mockResolvedValue(unauthorizedResponse)
    refreshAccountTokenServiceSpy.execute.mockResolvedValue(left(new Error()))

    const promise = sut.request(mockHttpRequest())

    await vi.runAllTimersAsync()

    await expect(promise).resolves.toEqual(unauthorizedResponse)
  })

  test('deve retornar resposta de erro do httpClient se não houver nenhuma conta salva', async () => {
    vi.useFakeTimers()

    const { sut, httpClientSpy, refreshAccountTokenServiceSpy } = makeSut()

    const unauthorizedResponse = mockErrorHttpResponse({
      statusCode: HttpStatusCode.unauthorized,
    })

    vi.spyOn(httpClientSpy, 'request').mockResolvedValue(unauthorizedResponse)
    refreshAccountTokenServiceSpy.execute.mockResolvedValue(right(mockAccountTokenSchema()))

    const promise = sut.request(mockHttpRequest())

    await vi.runAllTimersAsync()

    await expect(promise).resolves.toEqual(unauthorizedResponse)
  })

  test('deve chamar storage set com novo token da conta', async () => {
    vi.useFakeTimers()

    const { sut, httpClientSpy, storageSpy, refreshAccountTokenServiceSpy, getKey } = makeSut()

    const accountKey = faker.string.uuid()
    getKey.mockResolvedValue(accountKey)
    const unauthorizedResponse = mockErrorHttpResponse({
      statusCode: HttpStatusCode.unauthorized,
    })
    const account = mockAccountTokenSchema()
    const newAccountToken = mockAccountTokenSchema()

    vi.spyOn(httpClientSpy, 'request').mockResolvedValue(unauthorizedResponse)
    storageSpy.get.mockReturnValue(account)
    refreshAccountTokenServiceSpy.execute.mockResolvedValue(right(newAccountToken))

    sut.request(mockHttpRequest())

    await vi.runAllTimersAsync()

    expect(storageSpy.set).toHaveBeenCalledWith(accountKey, {
      ...account,
      accessToken: newAccountToken.accessToken,
      refreshToken: newAccountToken.refreshToken,
    })
  })

  test('deve chamar httpClient request novamente ao finalizar refresh', async () => {
    vi.useFakeTimers()

    const { sut, httpClientSpy, storageSpy, refreshAccountTokenServiceSpy } = makeSut()

    const validResponse = mockSuccessHttpResponse({
      statusCode: HttpStatusCode.ok,
    })

    const requestSpy = vi
      .spyOn(httpClientSpy, 'request')
      .mockResolvedValueOnce(
        mockErrorHttpResponse({
          statusCode: HttpStatusCode.unauthorized,
        })
      )
      .mockResolvedValueOnce(validResponse)
    storageSpy.get.mockReturnValue(mockAccountTokenSchema())
    refreshAccountTokenServiceSpy.execute.mockResolvedValue(right(mockAccountTokenSchema()))

    const request = mockHttpRequest()
    const result = sut.request(request)

    await vi.runAllTimersAsync()

    expect(requestSpy).toHaveBeenNthCalledWith(2, request)
    await expect(result).resolves.toEqual(validResponse)
  })

  test('deve manter unauthorized simultâneo aguardando refresh token ser realizado', async () => {
    vi.useFakeTimers()

    const { sut, httpClientSpy, storageSpy, refreshAccountTokenServiceSpy } = makeSut()

    const firstCallValidResponse = mockSuccessHttpResponse({
      statusCode: HttpStatusCode.ok,
    })
    const secondCallValidResponse = mockSuccessHttpResponse({
      statusCode: HttpStatusCode.ok,
    })

    const requestSpy = vi
      .spyOn(httpClientSpy, 'request')
      .mockResolvedValueOnce(
        mockErrorHttpResponse({
          statusCode: HttpStatusCode.unauthorized,
        })
      )
      .mockResolvedValueOnce(
        mockErrorHttpResponse({
          statusCode: HttpStatusCode.unauthorized,
        })
      )
      .mockResolvedValueOnce(firstCallValidResponse)
      .mockResolvedValueOnce(secondCallValidResponse)
    storageSpy.get.mockReturnValue(mockAccountTokenSchema())
    refreshAccountTokenServiceSpy.execute.mockResolvedValueOnce(right(mockAccountTokenSchema()))

    const firstCallRequest = mockHttpRequest()
    const firstCallResult = sut.request(firstCallRequest)
    const secondCallRequest = mockHttpRequest()
    const secondCallResult = sut.request(secondCallRequest)

    await vi.runAllTimersAsync()

    expect(refreshAccountTokenServiceSpy.execute).toHaveBeenCalledOnce()
    expect(storageSpy.set).toHaveBeenCalledOnce()
    expect(requestSpy).toHaveBeenNthCalledWith(1, firstCallRequest)
    expect(requestSpy).toHaveBeenNthCalledWith(2, secondCallRequest)
    expect(requestSpy).toHaveBeenNthCalledWith(3, firstCallRequest)
    expect(requestSpy).toHaveBeenNthCalledWith(4, secondCallRequest)
    await expect(firstCallResult).resolves.toEqual(firstCallValidResponse)
    await expect(secondCallResult).resolves.toEqual(secondCallValidResponse)
  })
})
