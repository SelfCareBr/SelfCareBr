import { HttpClientSpy } from '@frontend/common/protocols'

import { AuthorizeHttpClientDecorator } from './authorize-http-client-decorator'

const makeSut = () => {
  const httpClientSpy = new HttpClientSpy()
  const storageSpy = {
    get: vi.fn(),
  }
  const getKey = vi.fn().mockResolvedValue('any_key')

  const sut = new AuthorizeHttpClientDecorator(storageSpy, httpClientSpy, getKey)

  return {
    sut,
    httpClientSpy,
    storageSpy,
  }
}

describe(AuthorizeHttpClientDecorator.name, () => {
  test('deve adicionar token do usuário ao header ao chamar o httpClient.request', async () => {
    const { sut, httpClientSpy, storageSpy } = makeSut()

    const account = {
      accessToken: 'access_token',
    }

    storageSpy.get.mockReturnValue(account)

    const requestSpy = vi.spyOn(httpClientSpy, 'request')

    const requestData = {
      url: 'any_url',
      body: {},
      method: 'post',
    } as const

    await sut.request(requestData)

    expect(requestSpy).toHaveBeenCalledWith({
      ...requestData,
      headers: {
        ['x-access-token']: account.accessToken,
      },
    })
  })
})
