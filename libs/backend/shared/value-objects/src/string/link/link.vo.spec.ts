import { AppError } from '@backend/shared/errors'

import { Link } from './link.vo'

const VALID_LINKS = ['example.com', 'http://example.com', 'https://example.com', 'www.example.com']
const INVALID_LINKS = [null, 0, 1, '', '/path']

describe('Value object - Link', () => {
  test.each(VALID_LINKS)('Deve aceitar links válidos', (link) => {
    const linkOrError = Link.create(link)

    expect(linkOrError.isRight()).toBeTruthy()
    expect(linkOrError.value).toBeInstanceOf(Link)
  })

  test.each(INVALID_LINKS)('Deve rejeitar links inválidos', (link) => {
    const linkOrError = Link.create(link as any)

    expect(linkOrError.isLeft()).toBeTruthy()
    expect(linkOrError.value).toBeInstanceOf(AppError)
  })

  test('Deve formatar pra string corretamente', () => {
    const linkOrError = Link.create('example.com')

    expect(linkOrError.isRight()).toBeTruthy()
    expect(linkOrError.value).toBeInstanceOf(Link)

    const link = linkOrError.value as Link

    expect(link.toString()).toEqual('example.com')
  })

  test('Deve remover protocolo http ao criar', () => {
    const linkOrError = Link.create('http://example.com')

    expect(linkOrError.isRight()).toBeTruthy()
    expect(linkOrError.value).toBeInstanceOf(Link)

    const link = linkOrError.value as Link
    expect(link.value).toEqual('example.com')
  })

  test('Deve remover protocolo https ao criar', () => {
    const linkOrError = Link.create('https://example.com')

    expect(linkOrError.isRight()).toBeTruthy()
    expect(linkOrError.value).toBeInstanceOf(Link)

    const link = linkOrError.value as Link
    expect(link.value).toEqual('example.com')
  })

  test('Deve remover espaços em branco ao formatar', () => {
    const linkOrError = Link.create('  https://example.com  ')

    expect(linkOrError.isRight()).toBeTruthy()
    expect(linkOrError.value).toBeInstanceOf(Link)

    const link = linkOrError.value as Link
    expect(link.value).toEqual('example.com')
  })

  test('Deve apresentar como https', () => {
    const linkOrError = Link.create('example.com')

    expect(linkOrError.isRight()).toBeTruthy()
    expect(linkOrError.value).toBeInstanceOf(Link)

    const link = linkOrError.value as Link

    expect(link.toHttps()).toEqual('https://example.com')
  })
})
