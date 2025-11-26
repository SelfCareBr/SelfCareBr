import { ExpirationYear } from '.'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'

const VALID_YEAR = '2500'
const INVALID_YEAR = '2010'

describe('Value object - ExpirationYear', () => {
  test('Deve aceitar um ano válido', () => {
    const expirationYearOrError = ExpirationYear.create(VALID_YEAR)

    expect(expirationYearOrError.isRight()).toBeTruthy()
    expect(expirationYearOrError.value).toBeInstanceOf(ExpirationYear)

    const expirationYear = expirationYearOrError.value as ExpirationYear
    expect(expirationYear.value).toEqual(VALID_YEAR)
  })

  test('Não deve aceitar um ano inválido', () => {
    const expirationYearOrError = ExpirationYear.create(INVALID_YEAR)

    expect(expirationYearOrError.isLeft()).toBeTruthy()
    expect(expirationYearOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um ano que não seja uma string', () => {
    const expirationYearOrError = ExpirationYear.create(2023 as any)

    expect(expirationYearOrError.isLeft()).toBeTruthy()
    expect(expirationYearOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const expirationYearOrError = ExpirationYear.create(VALID_YEAR)

    expect(expirationYearOrError.isRight()).toBeTruthy()
    expect(expirationYearOrError.value).toBeInstanceOf(ExpirationYear)

    const expirationYear = expirationYearOrError.value as ExpirationYear

    expect(expirationYear.toString()).toEqual(VALID_YEAR)
  })
})
