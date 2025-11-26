import { isPasswordValid } from './password.validator'

const validPassword = '1validpassword'
const invalidPasswordWithoutNumbers = 'invalid'
const invalidPasswordWithTooFewCharacters = '12345ab'

describe('Password Validator', () => {
  test('Deve aceitar password válido', () => {
    expect(isPasswordValid(validPassword)).toBeTruthy()
  })

  test('Não deve aceitar password sem números', () => {
    expect(isPasswordValid(invalidPasswordWithoutNumbers)).toBeFalsy()
  })

  test('Não deve aceitar password com menos de 8 caracteres', () => {
    expect(isPasswordValid(invalidPasswordWithTooFewCharacters)).toBeFalsy()
  })
})
