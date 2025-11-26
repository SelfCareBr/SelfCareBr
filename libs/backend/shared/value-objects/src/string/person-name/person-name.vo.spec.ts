import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { PersonName } from './person-name.vo'

const VALID_NAME = 'Valid Name'
const INVALID_NAME = 'Inv@lid Name'

describe('Value object - PersonName', () => {
  test('Deve aceitar um nome válido', () => {
    const personNameOrError = PersonName.create(VALID_NAME)

    expect(personNameOrError.isRight()).toBeTruthy()
    expect(personNameOrError.value).toBeInstanceOf(PersonName)

    const personName = personNameOrError.value as PersonName
    expect(personName.value).toEqual(VALID_NAME)
  })

  test('Não deve aceitar um nome inválido', () => {
    const personNameOrError = PersonName.create(INVALID_NAME)

    expect(personNameOrError.isLeft()).toBeTruthy()
    expect(personNameOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um nome que não seja uma string', () => {
    const personNameOrError = PersonName.create(15462312 as any)

    expect(personNameOrError.isLeft()).toBeTruthy()
    expect(personNameOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const personNameOrError = PersonName.create(VALID_NAME)

    expect(personNameOrError.isRight()).toBeTruthy()
    expect(personNameOrError.value).toBeInstanceOf(PersonName)

    const personName = personNameOrError.value as PersonName

    expect(personName.toString()).toEqual(VALID_NAME)
  })
})
