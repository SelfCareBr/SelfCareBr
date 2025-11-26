import { isPriceRangeValid } from './price-range.validator'

describe('PriceRange Validator', () => {
  test('deve aceitar um range de preço válido', () => {
    const range = 2
    expect(isPriceRangeValid(range)).toBeTruthy()
  })

  test('deve aceitar o range 1 (barato)', () => {
    expect(isPriceRangeValid(1)).toBeTruthy()
  })

  test('deve aceitar o range 2 (médio)', () => {
    expect(isPriceRangeValid(2)).toBeTruthy()
  })

  test('deve aceitar o range 3 (caro)', () => {
    expect(isPriceRangeValid(3)).toBeTruthy()
  })

  test('deve aceitar o range 4 (muito caro)', () => {
    expect(isPriceRangeValid(4)).toBeTruthy()
  })

  test('não deve aceitar o range 0', () => {
    expect(isPriceRangeValid(0)).toBeFalsy()
  })

  test('deve aceitar o range 5', () => {
    expect(isPriceRangeValid(5)).toBeTruthy()
  })

  test('não deve aceitar números negativos', () => {
    expect(isPriceRangeValid(-1)).toBeFalsy()
    expect(isPriceRangeValid(-10)).toBeFalsy()
  })

  test('não deve aceitar números decimais', () => {
    expect(isPriceRangeValid(1.5)).toBeFalsy()
    expect(isPriceRangeValid(2.7)).toBeFalsy()
  })

  test('não deve aceitar números muito grandes', () => {
    expect(isPriceRangeValid(100)).toBeFalsy()
    expect(isPriceRangeValid(1000)).toBeFalsy()
  })

  test('não deve aceitar valores não numéricos', () => {
    expect(isPriceRangeValid('1' as any)).toBeFalsy()
    expect(isPriceRangeValid(null as any)).toBeFalsy()
    expect(isPriceRangeValid(undefined as any)).toBeFalsy()
  })
})
