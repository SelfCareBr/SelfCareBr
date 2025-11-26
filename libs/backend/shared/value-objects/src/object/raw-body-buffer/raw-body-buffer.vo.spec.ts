import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { RawBodyBuffer } from './raw-body-buffer.vo'

describe('RawBodyBuffer VO', () => {
  test('deve criar com sucesso para Buffer não vazio', () => {
    const result = RawBodyBuffer.create(Buffer.from('{"ok":true}'))
    expect(result.isRight()).toBe(true)
  })

  test('deve falhar para Buffer vazio', () => {
    const result = RawBodyBuffer.create(Buffer.from(''))
    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
