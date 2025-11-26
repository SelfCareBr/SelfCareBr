import { isEmailValid } from './email.validator'

describe('Email Validator', () => {
  test('deve aceitar um email válido', () => {
    const email = 'any@mail.com'
    expect(isEmailValid(email)).toBeTruthy()
  })

  test('não deve aceitar um email maior do que 320 caracteres', () => {
    const email = 'l'.repeat(64) + '@' + 'd'.repeat(128) + '.' + 'd'.repeat(127)
    expect(isEmailValid(email)).toBeFalsy()
  })

  test('não deve aceitar que o domain part seja maior do que 255 caracteres', () => {
    const email = 'local@' + 'd'.repeat(128) + '.' + 'd'.repeat(127)
    expect(isEmailValid(email)).toBeFalsy()
  })

  test('não deve aceitar que o local part seja maior do que 64 caracteres', () => {
    const email = 'l'.repeat(65) + '@mail.com'
    expect(isEmailValid(email)).toBeFalsy()
  })

  test('não deve aceitar que o local part seja vazio', () => {
    const email = '@mail.com'
    expect(isEmailValid(email)).toBeFalsy()
  })

  test('não deve aceitar que o domain part seja vazio', () => {
    const email = 'any@'
    expect(isEmailValid(email)).toBeFalsy()
  })

  test('não deve aceitar que o domain part seja maior do que 63 caracteres', () => {
    const email = 'any@' + 'd'.repeat(64) + '.com'
    expect(isEmailValid(email)).toBeFalsy()
  })

  test('não deve aceitar que possua caracteres inválidos no local part', () => {
    const email = 'any email@mail.com'
    expect(isEmailValid(email)).toBeFalsy()
  })

  test('não deve aceitar que o local part tenha dois pontos em sequência', () => {
    const email = 'any..email@mail.com'
    expect(isEmailValid(email)).toBeFalsy()
  })

  test('não deve aceitar que o local part tenha ponto no final', () => {
    const email = 'any.@mail.com'
    expect(isEmailValid(email)).toBeFalsy()
  })

  test('não deve aceitar um email sem o símbolo de arroba', () => {
    const email = 'anymail.com'
    expect(isEmailValid(email)).toBeFalsy()
  })
})
