import { isExpirationMonthValid } from './expiration-month.validator'

const VALID_MONTHS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']
const INVALID_MONTHS = ['-1', '0', '13', 'NaN', 'null', 'undefined']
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

describe('ExpirationMonth Validator', () => {
  test.each(VALID_MONTHS)('Deve aceitar um mês valido', (month) => {
    expect(isExpirationMonthValid(month)).toBeTruthy()
  })

  test.each(INVALID_MONTHS)('Não deve aceitar um mês inválido', (month) => {
    expect(isExpirationMonthValid(month)).toBeFalsy()
  })

  test('Não deve começar nem terminar com espaços', () => {
    const month = ' 12 '
    expect(isExpirationMonthValid(month)).toBeFalsy()
  })

  test('Não deve aceitar um mês menor que o mínimo', () => {
    const month = '0'
    expect(isExpirationMonthValid(month)).toBeFalsy()
  })

  test('Não deve aceitar um mês maior que o máximo', () => {
    const month = '13'
    expect(isExpirationMonthValid(month)).toBeFalsy()
  })

  test.each(INVALID_CHARS)('Não deve possuir caracteres especiais', function (char) {
    const specialChar = `${char}`
    expect(isExpirationMonthValid(specialChar)).toBeFalsy()
  })
})
