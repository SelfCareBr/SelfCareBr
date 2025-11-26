import { compareStrings } from './compare-strings'

describe(compareStrings.name, () => {
  test('deve retornar falso para string diferente', () => {
    const result = compareStrings('a', 'b')

    expect(result).toBe(false)
  })

  test('deve retornar verdadeiro strings iguais', () => {
    const result = compareStrings('A', 'a')

    expect(result).toBe(true)
  })
})
