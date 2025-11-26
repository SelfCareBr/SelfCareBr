import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { ObjectiveType } from './objective-type.vo'

const VALID_OBJECTIVE_TYPE = 'signup'
const INVALID_OBJECTIVE_TYPE = 'invalid'

describe('Value Object - ObjectiveType', () => {
  test('Deve aceitar um ObjectiveType válido', () => {
    const objectiveTypeOrError = ObjectiveType.create(VALID_OBJECTIVE_TYPE)

    expect(objectiveTypeOrError.isRight()).toBeTruthy()
    expect(objectiveTypeOrError.value).toBeInstanceOf(ObjectiveType)
  })

  test('Não deve aceitar um ObjectiveType inválido', () => {
    const objectiveTypeOrError = ObjectiveType.create(INVALID_OBJECTIVE_TYPE)

    expect(objectiveTypeOrError.isLeft()).toBeTruthy()
    expect(objectiveTypeOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um ObjectiveType que não seja uma string', () => {
    const objectiveTypeOrError = ObjectiveType.create(12321 as any)

    expect(objectiveTypeOrError.isLeft()).toBeTruthy()
    expect(objectiveTypeOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const objectiveTypeOrError = ObjectiveType.create(VALID_OBJECTIVE_TYPE)

    expect(objectiveTypeOrError.isRight()).toBeTruthy()
    expect(objectiveTypeOrError.value).toBeInstanceOf(ObjectiveType)

    const objectiveType = objectiveTypeOrError.value as ObjectiveType

    expect(objectiveType.toString()).toEqual(VALID_OBJECTIVE_TYPE)
  })
})
