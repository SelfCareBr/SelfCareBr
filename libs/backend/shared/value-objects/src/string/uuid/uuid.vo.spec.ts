import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { Uuid } from './uuid.vo'

const VALID_UUID = 'a24a6ea4-ce75-4665-a070-57453082c256'
const INVALID_UUID = 'a24a6ea4-ce75-4665-a070'

describe('Value Object - UUID', () => {
  test('Deve aceitar um UUID válido', () => {
    const uuidOrError = Uuid.create(VALID_UUID)

    expect(uuidOrError.isRight()).toBeTruthy()
    expect(uuidOrError.value).toBeInstanceOf(Uuid)

    const uuid = uuidOrError.value as Uuid
    expect(uuid.value).toEqual(VALID_UUID)
  })

  test('Não deve aceitar um UUID inválido', () => {
    const uuidOrError = Uuid.create(INVALID_UUID)

    expect(uuidOrError.isLeft()).toBeTruthy()
    expect(uuidOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um UUID que não seja uma string', () => {
    const uuidOrError = Uuid.create(123123112312312 as any)

    expect(uuidOrError.isLeft()).toBeTruthy()
    expect(uuidOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const uuidOrError = Uuid.create(VALID_UUID)

    expect(uuidOrError.isRight()).toBeTruthy()
    expect(uuidOrError.value).toBeInstanceOf(Uuid)

    const uuid = uuidOrError.value as Uuid

    expect(uuid.toString()).toEqual(VALID_UUID)
  })
})
