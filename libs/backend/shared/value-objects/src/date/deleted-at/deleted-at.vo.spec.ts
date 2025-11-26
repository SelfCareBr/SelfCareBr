import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { DeletedAt } from './deleted-at.vo'

const VALID_DATE = new Date()
const INVALID_DATE = '01/01/2022'

describe('Value object - DeletedAt', () => {
  test('Deve aceitar deletedAt válidos', () => {
    const deletedAtOrError = DeletedAt.create(VALID_DATE)

    expect(deletedAtOrError.isRight()).toBeTruthy()
    expect(deletedAtOrError.value).toBeInstanceOf(DeletedAt)

    const deletedAt = deletedAtOrError.value as DeletedAt
    expect(deletedAt.value).toEqual(VALID_DATE)
  })

  test('Não deve aceitar deletedAt inválidos', () => {
    const deletedAtOrError = DeletedAt.create(INVALID_DATE as any)

    expect(deletedAtOrError.isLeft()).toBeTruthy()
    expect(deletedAtOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um deletedAt que não seja um date', () => {
    const deletedAtOrError = DeletedAt.create('12/01/2000' as any)

    expect(deletedAtOrError.isLeft()).toBeTruthy()
    expect(deletedAtOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve aceitar uma data de formato inválido', () => {
    const deletedAtOrError = DeletedAt.create(new Date('2000-32-80'))

    expect(deletedAtOrError.isLeft()).toBeTruthy()
  })

  test('Deve formatar pra string corretamente', () => {
    const deletedAtOrError = DeletedAt.create(new Date('2019-01-05T05:24:00.000Z'))

    expect(deletedAtOrError.isRight()).toBeTruthy()
    expect(deletedAtOrError.value).toBeInstanceOf(DeletedAt)

    const deletedAt = deletedAtOrError.value as DeletedAt

    expect(deletedAt.toString()).toEqual('05/01/2019 05:24:00')
  })
})
