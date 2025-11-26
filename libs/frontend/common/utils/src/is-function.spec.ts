import { isFunction } from './is-function'

describe(isFunction.name, () => {
  test('deve retornar falso para objetos que não são funções', () => {
    const result = isFunction({})

    expect(result).toBe(false)
  })

  test('deve retornar verdadeiro para objetos que são funções', () => {
    const a = ''

    const result = isFunction(() => a + a)

    expect(result).toBe(true)
  })
})
