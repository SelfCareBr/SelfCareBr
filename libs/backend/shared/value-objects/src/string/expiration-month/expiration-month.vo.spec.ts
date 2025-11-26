import { ExpirationMonth } from '.'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'

const VALID_MONTH = '06'
const INVALID_MONTH = '13'

describe('Value object - ExpirationMonth', () => {
  test('Deve aceitar um mês válido', () => {
    const expirationMonthOrError = ExpirationMonth.create(VALID_MONTH)

    expect(expirationMonthOrError.isRight()).toBeTruthy()
    expect(expirationMonthOrError.value).toBeInstanceOf(ExpirationMonth)

    const expirationMonth = expirationMonthOrError.value as ExpirationMonth
    expect(expirationMonth.value).toEqual(VALID_MONTH)
  })

  test('Não deve aceitar um mês inválido', () => {
    const expirationMonthOrError = ExpirationMonth.create(INVALID_MONTH)

    expect(expirationMonthOrError.isLeft()).toBeTruthy()
    expect(expirationMonthOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um mês que não seja uma string', () => {
    const expirationMonthOrError = ExpirationMonth.create(12 as any)

    expect(expirationMonthOrError.isLeft()).toBeTruthy()
    expect(expirationMonthOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const expirationMonthOrError = ExpirationMonth.create(VALID_MONTH)

    expect(expirationMonthOrError.isRight()).toBeTruthy()
    expect(expirationMonthOrError.value).toBeInstanceOf(ExpirationMonth)

    const expirationMonth = expirationMonthOrError.value as ExpirationMonth

    expect(expirationMonth.toString()).toEqual(VALID_MONTH)
  })
})
