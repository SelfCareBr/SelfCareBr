import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { AcceptsMultipleCoupons } from './accepts-multiple-coupons.vo'

const VALID_BOOL = true
const INVALID_BOOL = 'true' as any

describe('Value object - AcceptsMultipleCoupons', () => {
  test('Deve aceitar acceptsMultipleCoupons válido', () => {
    const acceptsMultipleCouponsOrError = AcceptsMultipleCoupons.create(VALID_BOOL)

    expect(acceptsMultipleCouponsOrError.isRight()).toBeTruthy()
    expect(acceptsMultipleCouponsOrError.value).toBeInstanceOf(AcceptsMultipleCoupons)

    const acceptsMultipleCoupons = acceptsMultipleCouponsOrError.value as AcceptsMultipleCoupons
    expect(acceptsMultipleCoupons.value).toEqual(VALID_BOOL)
  })

  test('Não deve aceitar acceptsMultipleCoupons inválido', () => {
    const acceptsMultipleCouponsOrError = AcceptsMultipleCoupons.create(INVALID_BOOL)

    expect(acceptsMultipleCouponsOrError.isLeft()).toBeTruthy()
    expect(acceptsMultipleCouponsOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um acceptsMultipleCoupons que não seja um boolean', () => {
    const acceptsMultipleCouponsOrError = AcceptsMultipleCoupons.create('true' as any)

    expect(acceptsMultipleCouponsOrError.isLeft()).toBeTruthy()
    expect(acceptsMultipleCouponsOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const acceptsMultipleCouponsOrError = AcceptsMultipleCoupons.create(VALID_BOOL)

    expect(acceptsMultipleCouponsOrError.isRight()).toBeTruthy()
    expect(acceptsMultipleCouponsOrError.value).toBeInstanceOf(AcceptsMultipleCoupons)

    const acceptsMultipleCoupons = acceptsMultipleCouponsOrError.value as AcceptsMultipleCoupons

    expect(acceptsMultipleCoupons.toString()).toEqual(VALID_BOOL.toString())
  })
})
