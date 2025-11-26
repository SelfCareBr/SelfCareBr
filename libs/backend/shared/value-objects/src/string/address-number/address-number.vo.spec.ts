import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { AddressNumber } from './address-number.vo'

const VALID_NUMBER = '123'
const INVALID_NUMBER_LONG = 'A'.repeat(11)

describe('Value object - AddressNumber', () => {
  test('deve aceitar um número de endereço válido', () => {
    const numberOrError = AddressNumber.create(VALID_NUMBER)

    expect(numberOrError.isRight()).toBeTruthy()
    expect(numberOrError.value).toBeInstanceOf(AddressNumber)

    const number = numberOrError.value as AddressNumber
    expect(number.value).toEqual('123')
  })

  test('deve aceitar um número de endereço com o tamanho mínimo', () => {
    const minNumber = '1'
    const numberOrError = AddressNumber.create(minNumber)

    expect(numberOrError.isRight()).toBeTruthy()
    expect(numberOrError.value).toBeInstanceOf(AddressNumber)

    const number = numberOrError.value as AddressNumber
    expect(number.value).toEqual('1')
  })

  test('deve aceitar um número de endereço com o tamanho máximo', () => {
    const maxNumber = 'A'.repeat(10)
    const numberOrError = AddressNumber.create(maxNumber)

    expect(numberOrError.isRight()).toBeTruthy()
    expect(numberOrError.value).toBeInstanceOf(AddressNumber)

    const number = numberOrError.value as AddressNumber
    expect(number.value).toEqual('A'.repeat(10))
  })

  test('não deve aceitar um número de endereço muito longo', () => {
    const numberOrError = AddressNumber.create(INVALID_NUMBER_LONG)

    expect(numberOrError.isLeft()).toBeTruthy()
    expect(numberOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('não deve aceitar um número de endereço com apenas espaços em branco', () => {
    const numberOrError = AddressNumber.create('   ')

    expect(numberOrError.isLeft()).toBeTruthy()
    expect(numberOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('não deve aceitar string vazia', () => {
    const numberOrError = AddressNumber.create('')

    expect(numberOrError.isLeft()).toBeTruthy()
    expect(numberOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('não deve aceitar caracteres inválidos', () => {
    const numberOrError = AddressNumber.create('123@')

    expect(numberOrError.isLeft()).toBeTruthy()
    expect(numberOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('não deve criar um AddressNumber que não seja uma string', () => {
    const numberOrError = AddressNumber.create(123 as any)

    expect(numberOrError.isLeft()).toBeTruthy()
    expect(numberOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('deve aceitar números com letras', () => {
    const numberOrError = AddressNumber.create('123A')

    expect(numberOrError.isRight()).toBeTruthy()
    expect(numberOrError.value).toBeInstanceOf(AddressNumber)

    const number = numberOrError.value as AddressNumber
    expect(number.value).toEqual('123A')
  })

  test('deve aceitar números com caracteres especiais válidos', () => {
    const numberOrError = AddressNumber.create('123-A')

    expect(numberOrError.isRight()).toBeTruthy()
    expect(numberOrError.value).toBeInstanceOf(AddressNumber)

    const number = numberOrError.value as AddressNumber
    expect(number.value).toEqual('123-A')
  })

  test('deve converter para maiúsculas e remover espaços', () => {
    const numberOrError = AddressNumber.create(' 123a ')

    expect(numberOrError.isRight()).toBeTruthy()
    expect(numberOrError.value).toBeInstanceOf(AddressNumber)

    const number = numberOrError.value as AddressNumber
    expect(number.value).toEqual('123A')
  })

  test('deve formatar para string corretamente', () => {
    const numberOrError = AddressNumber.create(VALID_NUMBER)

    expect(numberOrError.isRight()).toBeTruthy()
    expect(numberOrError.value).toBeInstanceOf(AddressNumber)

    const number = numberOrError.value as AddressNumber
    expect(number.toString()).toEqual('123')
  })
})
