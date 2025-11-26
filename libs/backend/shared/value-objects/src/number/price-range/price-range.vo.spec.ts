import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { PriceRange } from './price-range.vo'

describe('VO - PriceRange', () => {
  test('deve criar faixa de preço válida - 1', () => {
    const result = PriceRange.create(1)

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toBeInstanceOf(PriceRange)

    const priceRange = result.value as PriceRange
    expect(priceRange.value).toBe(1)
  })

  test('deve criar faixa de preço válida - 3', () => {
    const result = PriceRange.create(3)

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toBeInstanceOf(PriceRange)

    const priceRange = result.value as PriceRange
    expect(priceRange.value).toBe(3)
  })

  test('deve criar faixa de preço válida - 5', () => {
    const result = PriceRange.create(5)

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toBeInstanceOf(PriceRange)

    const priceRange = result.value as PriceRange
    expect(priceRange.value).toBe(5)
  })

  test('deve rejeitar faixa de preço menor que 1', () => {
    const result = PriceRange.create(0)

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('deve rejeitar faixa de preço maior que 5', () => {
    const result = PriceRange.create(6)

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('deve rejeitar número decimal', () => {
    const result = PriceRange.create(2.5)

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('deve formatar para string corretamente', () => {
    const result = PriceRange.create(3)

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toBeInstanceOf(PriceRange)

    const priceRange = result.value as PriceRange
    expect(priceRange.toString()).toEqual('3')
  })
})
