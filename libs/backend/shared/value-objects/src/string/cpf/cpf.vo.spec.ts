import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { cpfToString } from './cpf.to-string'
import { Cpf } from './cpf.vo'

const VALID_CPF = '54014992055'
const INVALID_CPF = '0000000000'

describe('Value object - Cpf', () => {
  test('Deve aceitar um cpf válido', () => {
    const cpfOrError = Cpf.create(VALID_CPF)

    expect(cpfOrError.isRight()).toBeTruthy()
    expect(cpfOrError.value).toBeInstanceOf(Cpf)

    const cpf = cpfOrError.value as Cpf
    expect(cpf.value).toEqual(VALID_CPF)
  })

  test('Não deve aceitar um cpf inválido', () => {
    const cpfOrError = Cpf.create(INVALID_CPF)

    expect(cpfOrError.isLeft()).toBeTruthy()
    expect(cpfOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um cpf que não seja uma string', () => {
    const cpfOrError = Cpf.create(54014992055 as any)

    expect(cpfOrError.isLeft()).toBeTruthy()
    expect(cpfOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const cpfOrError = Cpf.create(VALID_CPF)

    expect(cpfOrError.isRight()).toBeTruthy()
    expect(cpfOrError.value).toBeInstanceOf(Cpf)

    const cpf = cpfOrError.value as Cpf

    expect(cpf.toString()).toEqual(cpfToString(VALID_CPF))
  })
})
