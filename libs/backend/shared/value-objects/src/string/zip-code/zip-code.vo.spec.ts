import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { AddressZipCode } from './zip-code.vo'

const VALID_ZIP_CODE = '12345-678'
const INVALID_ZIP_CODE = '12345'

describe('Value object - AddressZipCode', () => {
  test('deve aceitar um CEP válido', () => {
    const zipCodeOrError = AddressZipCode.create(VALID_ZIP_CODE)

    expect(zipCodeOrError.isRight()).toBeTruthy()
    expect(zipCodeOrError.value).toBeInstanceOf(AddressZipCode)

    const zipCode = zipCodeOrError.value as AddressZipCode
    expect(zipCode.value).toEqual('12345-678')
  })

  test('deve aceitar um CEP sem formatação', () => {
    const zipCodeOrError = AddressZipCode.create('12345678')

    expect(zipCodeOrError.isRight()).toBeTruthy()
    expect(zipCodeOrError.value).toBeInstanceOf(AddressZipCode)

    const zipCode = zipCodeOrError.value as AddressZipCode
    expect(zipCode.value).toEqual('12345-678')
  })

  test('deve aceitar um CEP com caracteres especiais', () => {
    const zipCodeOrError = AddressZipCode.create('12345.678')

    expect(zipCodeOrError.isRight()).toBeTruthy()
    expect(zipCodeOrError.value).toBeInstanceOf(AddressZipCode)

    const zipCode = zipCodeOrError.value as AddressZipCode
    expect(zipCode.value).toEqual('12345-678')
  })

  test('não deve aceitar um CEP inválido', () => {
    const zipCodeOrError = AddressZipCode.create(INVALID_ZIP_CODE)

    expect(zipCodeOrError.isLeft()).toBeTruthy()
    expect(zipCodeOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('não deve aceitar um CEP com sequência de números iguais', () => {
    const zipCodeOrError = AddressZipCode.create('00000000')

    expect(zipCodeOrError.isLeft()).toBeTruthy()
    expect(zipCodeOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('não deve aceitar um CEP com menos de 8 dígitos', () => {
    const zipCodeOrError = AddressZipCode.create('1234567')

    expect(zipCodeOrError.isLeft()).toBeTruthy()
    expect(zipCodeOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('não deve aceitar um CEP com mais de 8 dígitos', () => {
    const zipCodeOrError = AddressZipCode.create('123456789')

    expect(zipCodeOrError.isLeft()).toBeTruthy()
    expect(zipCodeOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('não deve criar um AddressZipCode que não seja uma string', () => {
    const zipCodeOrError = AddressZipCode.create(12345678 as any)

    expect(zipCodeOrError.isLeft()).toBeTruthy()
    expect(zipCodeOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('deve formatar para string corretamente', () => {
    const zipCodeOrError = AddressZipCode.create(VALID_ZIP_CODE)

    expect(zipCodeOrError.isRight()).toBeTruthy()
    expect(zipCodeOrError.value).toBeInstanceOf(AddressZipCode)

    const zipCode = zipCodeOrError.value as AddressZipCode
    expect(zipCode.toString()).toEqual('12345-678')
  })
})
