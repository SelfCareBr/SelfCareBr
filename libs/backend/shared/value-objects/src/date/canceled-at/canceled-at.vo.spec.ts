import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { CanceledAt } from './canceled-at.vo'

const VALID_DATE = new Date()
const INVALID_DATE = '01/01/2022'

describe('Value object - CanceledAt', () => {
  test('Deve aceitar canceledAt válidos', () => {
    const canceledAtOrError = CanceledAt.create(VALID_DATE)

    expect(canceledAtOrError.isRight()).toBeTruthy()
    expect(canceledAtOrError.value).toBeInstanceOf(CanceledAt)

    const canceledAt = canceledAtOrError.value as CanceledAt
    expect(canceledAt.value).toEqual(VALID_DATE)
  })

  test('Não deve aceitar canceledAt inválidos', () => {
    const canceledAtOrError = CanceledAt.create(INVALID_DATE as any)

    expect(canceledAtOrError.isLeft()).toBeTruthy()
    expect(canceledAtOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um canceledAt que não seja um date', () => {
    const canceledAtOrError = CanceledAt.create('12/01/2000' as any)

    expect(canceledAtOrError.isLeft()).toBeTruthy()
    expect(canceledAtOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve aceitar uma data de formato inválido', () => {
    const canceledAtOrError = CanceledAt.create(new Date('2000-32-80'))

    expect(canceledAtOrError.isLeft()).toBeTruthy()
  })

  test('Deve formatar pra string corretamente', () => {
    const canceledAtOrError = CanceledAt.create(new Date('2019-01-05T05:24:00.000Z'))

    expect(canceledAtOrError.isRight()).toBeTruthy()
    expect(canceledAtOrError.value).toBeInstanceOf(CanceledAt)

    const canceledAt = canceledAtOrError.value as CanceledAt

    expect(canceledAt.toString()).toEqual('05/01/2019 05:24:00')
  })
})
