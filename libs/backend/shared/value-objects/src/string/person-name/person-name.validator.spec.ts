import { isPersonNameValid } from './person-name.validator'

const INVALID_CHARS = [
  '<',
  '>',
  '!',
  '@',
  '#',
  '$',
  '%',
  '^',
  '&',
  '*',
  '(',
  ')',
  '?',
  '/',
  '|',
  ':',
  ';',
  '"',
  '{',
  '}',
  '~',
  ',',
  '[',
  ']',
  '`',
  '\\',
]

describe('PersonName Validator', () => {
  test('deve aceitar um nome válido', () => {
    const name = 'John Doe'
    expect(isPersonNameValid(name)).toBeTruthy()
  })

  test('deve aceitar um nome com ç', () => {
    const name = 'John Doç'
    expect(isPersonNameValid(name)).toBeTruthy()
  })

  test('deve aceitar um nome com acento', () => {
    const name = 'John Doé'
    expect(isPersonNameValid(name)).toBeTruthy()
  })

  test('deve aceitar um nome com apóstrofo', () => {
    const name = "Monkey D' Ruffy"
    expect(isPersonNameValid(name)).toBeTruthy()
  })

  test('deve aceitar um nome com número', () => {
    const name = 'John 1'
    expect(isPersonNameValid(name)).toBeTruthy()
  })

  test('deve aceitar um sobrenome com um caractere', () => {
    const name = 'John A'
    expect(isPersonNameValid(name)).toBeTruthy()
  })

  test('deve aceitar um nome com mais de duas palavras', () => {
    const name = 'John Wick Jr'
    expect(isPersonNameValid(name)).toBeTruthy()
  })

  test('não deve começar nem terminar com espaços', () => {
    const name = ' invalid '
    expect(isPersonNameValid(name)).toBeFalsy()
  })

  test('não deve aceitar nomes com palavras de menos de duas palavras', () => {
    const name = 'John'
    expect(isPersonNameValid(name)).toBeFalsy()
  })

  test('não deve aceitar nomes com menos de duas letras', () => {
    const name = 'X Ae'
    expect(isPersonNameValid(name)).toBeFalsy()
  })

  test('não deve ter mais que 51 caracteres', () => {
    const name = 'a'.repeat(51)
    expect(isPersonNameValid(name)).toBeFalsy()
  })

  test.each(INVALID_CHARS)('não deve possuir caracteres especiais', function (char) {
    const specialName = `John D${char}h`

    expect(isPersonNameValid(specialName)).toBeFalsy()
  })
})
