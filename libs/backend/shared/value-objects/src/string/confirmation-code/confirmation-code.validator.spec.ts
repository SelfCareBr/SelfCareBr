import { isConfirmationCodeValid } from './confirmation-code.validator'

const VALID_CONFIRMATION_CODE = ['000000', '543210', '999999']

const INVALID_CONFIRMATION_CODE = [
  '123',
  '12345a',
  '12345',
  '1234567',
  'abcde1',
  'abcdef',
  '123456a',
  'invalid',
]

describe('Confirmation Code Validator', () => {
  test.each(VALID_CONFIRMATION_CODE)('Deve aceitar um código válido', function (code) {
    expect(isConfirmationCodeValid(code)).toBe(true)
  })

  test.each(INVALID_CONFIRMATION_CODE)('Não deve aceitar um código inválido', function (code) {
    expect(isConfirmationCodeValid(code)).toBe(false)
  })
})
