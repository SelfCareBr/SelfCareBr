import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { Password } from './password.vo'

const VALID_PASSWORD = '1validpassword'
const INVALID_PASSWORD = 'invalid'

describe('Value Object - Password', () => {
  test('Deve criar um password com valor válido', () => {
    const passwordOrError = Password.create(VALID_PASSWORD)

    expect(passwordOrError.isRight()).toBeTruthy()
    expect(passwordOrError.value).toBeInstanceOf(Password)

    const password = passwordOrError.value as Password
    expect(password.value).toEqual(VALID_PASSWORD)
  })

  test('Não deve criar um password com valor inválido', () => {
    const passwordOrError = Password.create(INVALID_PASSWORD)

    expect(passwordOrError.isLeft()).toBeTruthy()
    expect(passwordOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um password que não seja uma string', () => {
    const passwordOrError = Password.create(15462312 as any)

    expect(passwordOrError.isLeft()).toBeTruthy()
    expect(passwordOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const passwordOrError = Password.create(VALID_PASSWORD)

    expect(passwordOrError.isRight()).toBeTruthy()
    expect(passwordOrError.value).toBeInstanceOf(Password)

    const password = passwordOrError.value as Password

    expect(password.toString()).toEqual(VALID_PASSWORD)
  })
})
