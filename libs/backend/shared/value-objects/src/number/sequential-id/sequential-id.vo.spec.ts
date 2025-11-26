import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { SequentialId } from './sequential-id.vo'

const VALID_SEQUENTIAL_ID = 2
const INVALID_SEQUENTIAL_ID = 2.3

describe('Value Object - sequentialId', () => {
  test('Deve criar um SequentialId com valor válido', () => {
    const sequentialIdOrError = SequentialId.create(VALID_SEQUENTIAL_ID)

    expect(sequentialIdOrError.isRight()).toBeTruthy()
    expect(sequentialIdOrError.value).toBeInstanceOf(SequentialId)

    const sequentialId = sequentialIdOrError.value as SequentialId
    expect(sequentialId.value).toEqual(VALID_SEQUENTIAL_ID)
  })

  test('Não deve criar um SequentialId com valor inválido', () => {
    const sequentialIdOrError = SequentialId.create(INVALID_SEQUENTIAL_ID)

    expect(sequentialIdOrError.isLeft()).toBeTruthy()
    expect(sequentialIdOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um SequentialId que não seja um number', () => {
    const sequentialIdOrError = SequentialId.create('12' as any)

    expect(sequentialIdOrError.isLeft()).toBeTruthy()
    expect(sequentialIdOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const sequentialIdOrError = SequentialId.create(VALID_SEQUENTIAL_ID)

    expect(sequentialIdOrError.isRight()).toBeTruthy()
    expect(sequentialIdOrError.value).toBeInstanceOf(SequentialId)

    const sequentialId = sequentialIdOrError.value as SequentialId

    expect(sequentialId.toString()).toEqual(VALID_SEQUENTIAL_ID.toString())
  })
})
