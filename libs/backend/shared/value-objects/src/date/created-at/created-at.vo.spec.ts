import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { CreatedAt } from './created-at.vo'

const VALID_DATE = new Date()
const INVALID_DATE = '01/01/2022'

describe('Value object - CreatedAt', () => {
  test('Deve aceitar createdAt válidos', () => {
    const createdAtOrError = CreatedAt.create(VALID_DATE)

    expect(createdAtOrError.isRight()).toBeTruthy()
    expect(createdAtOrError.value).toBeInstanceOf(CreatedAt)

    const createdAt = createdAtOrError.value as CreatedAt
    expect(createdAt.value).toEqual(VALID_DATE)
  })

  test('Não deve aceitar createdAt inválidos', () => {
    const createdAtOrError = CreatedAt.create(INVALID_DATE as any)

    expect(createdAtOrError.isLeft()).toBeTruthy()
    expect(createdAtOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um createdAt que não seja um date', () => {
    const createdAtOrError = CreatedAt.create('12/01/2000' as any)

    expect(createdAtOrError.isLeft()).toBeTruthy()
    expect(createdAtOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve aceitar uma data de formato inválido', () => {
    const createdAtOrError = CreatedAt.create(new Date('2000-32-80'))

    expect(createdAtOrError.isLeft()).toBeTruthy()
  })

  test('Deve formatar pra string corretamente', () => {
    const createdAtOrError = CreatedAt.create(new Date('2019-01-05T05:24:00.000Z'))

    expect(createdAtOrError.isRight()).toBeTruthy()
    expect(createdAtOrError.value).toBeInstanceOf(CreatedAt)

    const createdAt = createdAtOrError.value as CreatedAt

    expect(createdAt.toString()).toEqual('05/01/2019 05:24:00')
  })
})
