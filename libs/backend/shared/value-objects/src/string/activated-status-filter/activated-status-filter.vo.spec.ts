import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { ActivatedStatusFilter } from './activated-status-filter.vo'

const VALID_LISTING_FILTER = 'only_deactivated'
const INVALID_LISTING_FILTER = 'invalid'

describe('Value Object - ActivatedStatusFilter', () => {
  test('Deve aceitar uma ActivatedStatusFilter válida', () => {
    const activatedStatusFilterOrError = ActivatedStatusFilter.create(VALID_LISTING_FILTER)

    expect(activatedStatusFilterOrError.isRight()).toBeTruthy()
    expect(activatedStatusFilterOrError.value).toBeInstanceOf(ActivatedStatusFilter)
  })

  test('Não deve aceitar uma ActivatedStatusFilter inválida', () => {
    const activatedStatusFilterOrError = ActivatedStatusFilter.create(INVALID_LISTING_FILTER)

    expect(activatedStatusFilterOrError.isLeft()).toBeTruthy()
    expect(activatedStatusFilterOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar uma ActivatedStatusFilter que não seja uma string', () => {
    const activatedStatusFilterOrError = ActivatedStatusFilter.create(12121111 as any)

    expect(activatedStatusFilterOrError.isLeft()).toBeTruthy()
    expect(activatedStatusFilterOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const activatedStatusFilterOrError = ActivatedStatusFilter.create(VALID_LISTING_FILTER)

    expect(activatedStatusFilterOrError.isRight()).toBeTruthy()
    expect(activatedStatusFilterOrError.value).toBeInstanceOf(ActivatedStatusFilter)

    const activatedStatusFilter = activatedStatusFilterOrError.value as ActivatedStatusFilter

    expect(activatedStatusFilter.toString()).toEqual(VALID_LISTING_FILTER)
  })
})
