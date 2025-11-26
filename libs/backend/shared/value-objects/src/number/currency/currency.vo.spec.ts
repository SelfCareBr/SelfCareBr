import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { currencyToString } from './currency.to-string'
import { Currency } from './currency.vo'

const VALID_CURRENCY = 1285
const INVALID_CURRENCY = 12.851

describe('Value Object - Currency', () => {
  test('Deve aceitar um Currency válido', () => {
    const currencyOrError = Currency.create(VALID_CURRENCY)

    expect(currencyOrError.isRight()).toBeTruthy()
    expect(currencyOrError.value).toBeInstanceOf(Currency)

    const currency = currencyOrError.value as Currency
    expect(currency.value).toEqual(1285)
  })

  test('Não deve aceitar um Currency inválido', () => {
    const currencyOrError = Currency.create(INVALID_CURRENCY as any)

    expect(currencyOrError.isLeft()).toBeTruthy()
    expect(currencyOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um Currency que não seja um number', () => {
    const currencyOrError = Currency.create('12.59' as any)

    expect(currencyOrError.isLeft()).toBeTruthy()
    expect(currencyOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const currencyOrError = Currency.create(VALID_CURRENCY)

    expect(currencyOrError.isRight()).toBeTruthy()
    expect(currencyOrError.value).toBeInstanceOf(Currency)

    const currency = currencyOrError.value as Currency

    expect(currency.toString()).toEqual(currencyToString(VALID_CURRENCY))
  })
})
