import { Cnpj } from '.'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { cnpjToString } from './cnpj.to-string'

const VALID_CNPJ = '46848964000195'
const INVALID_CNPJ = '11222333444455'

describe('Value object - Cnpj', () => {
  test('Deve aceitar um cnpj válido', () => {
    const cnpjOrError = Cnpj.create(VALID_CNPJ)

    expect(cnpjOrError.isRight()).toBeTruthy()
    expect(cnpjOrError.value).toBeInstanceOf(Cnpj)

    const cnpj = cnpjOrError.value as Cnpj
    expect(cnpj.value).toEqual(VALID_CNPJ)
  })

  test('Não deve aceitar um cnpj inválido', () => {
    const cnpjOrError = Cnpj.create(INVALID_CNPJ)

    expect(cnpjOrError.isLeft()).toBeTruthy()
    expect(cnpjOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um cnpj que não seja uma string', () => {
    const cnpjOrError = Cnpj.create(12345678912 as any)

    expect(cnpjOrError.isLeft()).toBeTruthy()
    expect(cnpjOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const cnpjOrError = Cnpj.create(VALID_CNPJ)

    expect(cnpjOrError.isRight()).toBeTruthy()
    expect(cnpjOrError.value).toBeInstanceOf(Cnpj)

    const cnpj = cnpjOrError.value as Cnpj

    expect(cnpj.toString()).toEqual(cnpjToString(VALID_CNPJ))
  })
})
