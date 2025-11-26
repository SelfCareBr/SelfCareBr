import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { IsExpired } from './is-expired.vo'

const VALID_BOOL = true
const INVALID_BOOL = 'true' as any

describe('Value object - IsExpired', () => {
  test('Deve aceitar isExpired válido', () => {
    const acceptsMultipleCouponsOrError = IsExpired.create(VALID_BOOL)

    expect(acceptsMultipleCouponsOrError.isRight()).toBeTruthy()
    expect(acceptsMultipleCouponsOrError.value).toBeInstanceOf(IsExpired)

    const acceptsMultipleCoupons = acceptsMultipleCouponsOrError.value as IsExpired
    expect(acceptsMultipleCoupons.value).toEqual(VALID_BOOL)
  })

  test('Não deve aceitar isExpired inválido', () => {
    const acceptsMultipleCouponsOrError = IsExpired.create(INVALID_BOOL)

    expect(acceptsMultipleCouponsOrError.isLeft()).toBeTruthy()
    expect(acceptsMultipleCouponsOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um isExpired que não seja um boolean', () => {
    const acceptsMultipleCouponsOrError = IsExpired.create('true' as any)

    expect(acceptsMultipleCouponsOrError.isLeft()).toBeTruthy()
    expect(acceptsMultipleCouponsOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const acceptsMultipleCouponsOrError = IsExpired.create(VALID_BOOL)

    expect(acceptsMultipleCouponsOrError.isRight()).toBeTruthy()
    expect(acceptsMultipleCouponsOrError.value).toBeInstanceOf(IsExpired)

    const acceptsMultipleCoupons = acceptsMultipleCouponsOrError.value as IsExpired

    expect(acceptsMultipleCoupons.toString()).toEqual(VALID_BOOL.toString())
  })
})
