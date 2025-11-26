import { isExpirationYearValid } from './expiration-year.validator'

const INVALID_CHARS = [
  '<',
  '>',
  ',',
  '!',
  '@',
  '#',
  '$',
  '%',
  '&',
  '*',
  '(',
  ')',
  '?',
  '|',
  ':',
  ';',
  '"',
  '{',
  '}',
  '~',
  '[',
  ']',
  '`',
  '\\',
]

describe('ExpirationYear Validator', () => {
  test('Deve aceitar um ano válido', () => {
    const year = '2500'
    expect(isExpirationYearValid(year)).toBeTruthy()
  })

  test('Não deve começar nem terminar com espaços', () => {
    const year = ' 2024 '
    expect(isExpirationYearValid(year)).toBeFalsy()
  })

  test('Não deve aceitar um ano menor que o atual', () => {
    const year = '2023'
    expect(isExpirationYearValid(year)).toBeFalsy()
  })

  test.each(INVALID_CHARS)('Não deve possuir caracteres especiais', function (char) {
    const specialChar = `${char}`
    expect(isExpirationYearValid(specialChar)).toBeFalsy()
  })
})
