import { isLinkValid } from './link.validator'

describe('Link Validator', () => {
  test('deve aceitar um link HTTP válido', () => {
    const link = 'http://example.com'
    expect(isLinkValid(link)).toBeTruthy()
  })

  test('deve aceitar um link HTTPS válido', () => {
    const link = 'https://example.com'
    expect(isLinkValid(link)).toBeTruthy()
  })

  test('deve aceitar um link com caminho', () => {
    const link = 'https://example.com/path/to/page'
    expect(isLinkValid(link)).toBeTruthy()
  })

  test('deve aceitar um link com query parameters', () => {
    const link = 'https://example.com?param1=value1&param2=value2'
    expect(isLinkValid(link)).toBeTruthy()
  })

  test('deve aceitar um link com fragment', () => {
    const link = 'https://example.com/page#section'
    expect(isLinkValid(link)).toBeTruthy()
  })

  test('deve aceitar um link www sem protocolo', () => {
    const link = 'www.example.com'
    expect(isLinkValid(link)).toBeTruthy()
  })

  test('deve aceitar um link www com caminho', () => {
    const link = 'www.example.com/path'
    expect(isLinkValid(link)).toBeTruthy()
  })

  test('não deve aceitar um link maior do que 2048 caracteres', () => {
    const link = 'https://example.com/' + 'a'.repeat(2040)
    expect(isLinkValid(link)).toBeFalsy()
  })

  test('não deve aceitar um link menor do que 10 caracteres', () => {
    const link = 'http://a'
    expect(isLinkValid(link)).toBeFalsy()
  })

  test('não deve aceitar um link com espaços', () => {
    const link = 'https://example.com/path with spaces'
    expect(isLinkValid(link)).toBeFalsy()
  })

  test('não deve aceitar um link com caracteres inválidos', () => {
    const link = 'https://example.com/path<invalid>'
    expect(isLinkValid(link)).toBeFalsy()
  })

  test('não deve aceitar um link com protocolo inválido', () => {
    const link = 'ftp://example.com'
    expect(isLinkValid(link)).toBeFalsy()
  })

  test('não deve aceitar um link com formato inválido', () => {
    const link = 'not-a-link'
    expect(isLinkValid(link)).toBeFalsy()
  })

  test('não deve aceitar um link vazio', () => {
    const link = ''
    expect(isLinkValid(link)).toBeFalsy()
  })

  test('deve aceitar um link com subdomínio', () => {
    const link = 'https://api.example.com'
    expect(isLinkValid(link)).toBeTruthy()
  })

  test('deve aceitar um link com porta', () => {
    const link = 'https://example.com:8080'
    expect(isLinkValid(link)).toBeTruthy()
  })
})
