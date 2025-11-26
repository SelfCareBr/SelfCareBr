import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { UpdatedAt } from './updated-at.vo'

const VALID_DATE = new Date()
const INVALID_DATE = '01/01/2022' as any

describe('Value object - UpdatedAt', () => {
  test('Deve aceitar updatedAt válidos', () => {
    const updatedAtOrError = UpdatedAt.create(VALID_DATE)
    expect(updatedAtOrError.isRight()).toBeTruthy()
    expect(updatedAtOrError.value).toBeInstanceOf(UpdatedAt)

    const updatedAt = updatedAtOrError.value as UpdatedAt
    expect(updatedAt.value).toEqual(VALID_DATE)
  })

  test('Não deve aceitar updatedAt inválidos', () => {
    const updatedAtOrError = UpdatedAt.create(INVALID_DATE)

    expect(updatedAtOrError.isLeft()).toBeTruthy()
    expect(updatedAtOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um UpdatedAt que não seja um date', () => {
    const updatedAtOrError = UpdatedAt.create('12/01/2000' as any)

    expect(updatedAtOrError.isLeft()).toBeTruthy()
    expect(updatedAtOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve aceitar uma data de formato inválido', () => {
    const updatedAtOrError = UpdatedAt.create(new Date('2000-32-80'))

    expect(updatedAtOrError.isLeft()).toBeTruthy()
  })

  test('Deve formatar pra string corretamente', () => {
    const updatedAtOrError = UpdatedAt.create(new Date('2019-01-05T05:24:00.000Z'))
    expect(updatedAtOrError.isRight()).toBeTruthy()
    expect(updatedAtOrError.value).toBeInstanceOf(UpdatedAt)

    const updatedAt = updatedAtOrError.value as UpdatedAt

    expect(updatedAt.toString()).toEqual('05/01/2019 05:24:00')
  })
})
