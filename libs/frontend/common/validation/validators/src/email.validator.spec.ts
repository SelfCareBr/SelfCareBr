import { EmailValidator } from './email.validator'

describe(EmailValidator.name, () => {
  test('deve aceitar um email válido', () => {
    const validator = new EmailValidator('email')
    const email = 'email@example.com'
    const result = validator.validate({ email })
    expect(result).toBeNull()
  })

  test('não deve aceitar um email maior do que 320 caracteres', () => {
    const email = 'l'.repeat(64) + '@' + 'd'.repeat(128) + '.' + 'd'.repeat(127)
    const validator = new EmailValidator('email')
    const result = validator.validate({ email })
    expect(result).toEqual(new Error('Email Inválido'))
  })

  test('não deve aceitar que o domain part seja maior do que 255 caracteres', () => {
    const email = 'local@' + 'd'.repeat(128) + '.' + 'd'.repeat(127)
    const validator = new EmailValidator('email')
    const result = validator.validate({ email })
    expect(result).toEqual(new Error('Email Inválido'))
  })

  test('não deve aceitar que o local part seja maior do que 64 caracteres', () => {
    const email = 'l'.repeat(65) + '@mail.com'
    const validator = new EmailValidator('email')
    const result = validator.validate({ email })
    expect(result).toEqual(new Error('Email Inválido'))
  })

  test('não deve aceitar que o local part seja vazio', () => {
    const email = '@mail.com'

    const validator = new EmailValidator('email')
    const result = validator.validate({ email })
    expect(result).toEqual(new Error('Email Inválido'))
  })

  test('não deve aceitar que o domain part seja vazio', () => {
    const email = 'any@'
    const validator = new EmailValidator('email')
    const result = validator.validate({ email })
    expect(result).toEqual(new Error('Email Inválido'))
  })

  test('não deve aceitar que o domain part seja maior do que 63 caracteres', () => {
    const email = 'any@' + 'd'.repeat(64) + '.com'
    const validator = new EmailValidator('email')
    const result = validator.validate({ email })
    expect(result).toEqual(new Error('Email Inválido'))
  })

  test('não deve aceitar que possua caracteres inválidos no local part', () => {
    const email = 'any email@mail.com'
    const validator = new EmailValidator('email')
    const result = validator.validate({ email })
    expect(result).toEqual(new Error('Email Inválido'))
  })

  test('não deve aceitar que o local part tenha dois pontos em sequência', () => {
    const email = 'any..email@mail.com'
    const validator = new EmailValidator('email')
    const result = validator.validate({ email })
    expect(result).toEqual(new Error('Email Inválido'))
  })

  test('não deve aceitar que o local part tenha ponto no final', () => {
    const email = 'any.@mail.com'
    const validator = new EmailValidator('email')
    const result = validator.validate({ email })
    expect(result).toEqual(new Error('Email Inválido'))
  })

  test('não deve aceitar um email sem o símbolo de arroba', () => {
    const email = 'anymail.com'
    const validator = new EmailValidator('email')
    const result = validator.validate({ email })
    expect(result).toEqual(new Error('Email Inválido'))
  })

  test('não deve aceitar email com string vazia', () => {
    const email = ''
    const validator = new EmailValidator('email')
    const result = validator.validate({ email })
    expect(result).toEqual(new Error('Email Inválido'))
  })
})
