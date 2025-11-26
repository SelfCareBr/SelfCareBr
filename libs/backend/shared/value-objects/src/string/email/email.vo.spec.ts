import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { Email } from './email.vo'

const VALID_EMAIL = 'valid@email.com'
const INVALID_EMAIL = 'johndoe@mail'

describe('Value object - Email', () => {
  test('Deve aceitar um email válido', () => {
    const emailOrError = Email.create(VALID_EMAIL)

    expect(emailOrError.isRight()).toBeTruthy()
    expect(emailOrError.value).toBeInstanceOf(Email)

    const email = emailOrError.value as Email
    expect(email.value).toEqual(VALID_EMAIL)
  })

  test('Não deve aceitar emails inválidos', () => {
    const emailOrError = Email.create(INVALID_EMAIL)

    expect(emailOrError.isLeft()).toBeTruthy()
    expect(emailOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um Email que não seja uma string', () => {
    const emailOrError = Email.create(33333 as any)

    expect(emailOrError.isLeft()).toBeTruthy()
    expect(emailOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const emailOrError = Email.create(VALID_EMAIL)

    expect(emailOrError.isRight()).toBeTruthy()
    expect(emailOrError.value).toBeInstanceOf(Email)

    const email = emailOrError.value as Email

    expect(email.toString()).toEqual(VALID_EMAIL)
  })
})
