import { isRawBodyBufferValid } from './raw-body-buffer.validator'

describe('isRawBodyBufferValid', () => {
  test('deve aceitar Buffer não vazio', () => {
    const buf = Buffer.from('{"a":1}')
    expect(isRawBodyBufferValid(buf)).toBe(true)
  })

  test('não deve aceitar Buffer vazio', () => {
    const buf = Buffer.from('')
    expect(isRawBodyBufferValid(buf)).toBe(false)
  })

  test('não deve aceitar tipo inválido', () => {
    expect(isRawBodyBufferValid('not-a-buffer' as any)).toBe(false)
  })
})
