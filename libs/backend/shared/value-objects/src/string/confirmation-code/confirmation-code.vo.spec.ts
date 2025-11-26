import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { ConfirmationCode } from './confirmation-code.vo'

describe('Value Object - Confirmation Code', () => {
  test('Deve aceitar um ConfirmationCode válido', () => {
    const codeOrError = ConfirmationCode.create('123456')
    expect(codeOrError.isRight()).toBeTruthy()
    expect(codeOrError.value).toBeInstanceOf(ConfirmationCode)
  })

  test('Não deve aceitar um ConfirmationCode inválido', () => {
    const codeOrError = ConfirmationCode.create('12345a')
    expect(codeOrError.isLeft()).toBeTruthy()
    expect(codeOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um ConfirmationCode que não seja uma string', () => {
    const codeOrError = ConfirmationCode.create(1234 as any)

    expect(codeOrError.isLeft()).toBeTruthy()
    expect(codeOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const codeOrError = ConfirmationCode.create('123456')

    expect(codeOrError.isRight()).toBeTruthy()
    expect(codeOrError.value).toBeInstanceOf(ConfirmationCode)

    const confirmationCode = codeOrError.value as ConfirmationCode

    expect(confirmationCode.toString()).toEqual('123456')
  })

  test('Deve gerar um código aleatório válido', () => {
    const randomCode = ConfirmationCode.generateRandomCode()

    expect(typeof randomCode).toBe('string')
    expect(randomCode).toHaveLength(6)
    expect(randomCode).toMatch(/^\d{6}$/)
  })

  test('Deve gerar códigos diferentes em cada chamada', () => {
    const code1 = ConfirmationCode.generateRandomCode()
    const code2 = ConfirmationCode.generateRandomCode()
    const code3 = ConfirmationCode.generateRandomCode()

    expect(code1).not.toEqual(code2)
    expect(code2).not.toEqual(code3)
    expect(code1).not.toEqual(code3)
  })

  test('Deve gerar apenas números no código aleatório', () => {
    const randomCode = ConfirmationCode.generateRandomCode()

    expect(randomCode).toMatch(/^\d+$/)
    expect(randomCode).not.toMatch(/[a-zA-Z]/)
    expect(randomCode).not.toMatch(/[^0-9]/)
  })
})
