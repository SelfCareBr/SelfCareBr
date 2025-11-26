import { isValidDate } from './is-valid-date'

describe(isValidDate.name, () => {
  test('deve retornar falso se data for inválida', () => {
    expect(isValidDate(new Date('invalid'))).toBe(false)
  })

  test('deve retornar falso se data for verdadeira', () => {
    expect(isValidDate(new Date())).toBe(true)
  })
})
