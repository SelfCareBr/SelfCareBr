import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { OnlyWithAvailableCoupons } from './only-with-available-coupons.vo'

const VALID_BOOL = true
const INVALID_BOOL = 'true' as any

describe('Value object - OnlyWithAvailableCoupons', () => {
  test('Deve aceitar valor válido', () => {
    const voOrError = OnlyWithAvailableCoupons.create(VALID_BOOL)

    expect(voOrError.isRight()).toBeTruthy()
    expect(voOrError.value).toBeInstanceOf(OnlyWithAvailableCoupons)

    const vo = voOrError.value as OnlyWithAvailableCoupons
    expect(vo.value).toEqual(VALID_BOOL)
  })

  test('Não deve aceitar valor inválido', () => {
    const voOrError = OnlyWithAvailableCoupons.create(INVALID_BOOL)

    expect(voOrError.isLeft()).toBeTruthy()
    expect(voOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const voOrError = OnlyWithAvailableCoupons.create(VALID_BOOL)

    expect(voOrError.isRight()).toBeTruthy()
    expect(voOrError.value).toBeInstanceOf(OnlyWithAvailableCoupons)

    const vo = voOrError.value as OnlyWithAvailableCoupons

    expect(vo.toString()).toEqual(VALID_BOOL.toString())
  })
})
