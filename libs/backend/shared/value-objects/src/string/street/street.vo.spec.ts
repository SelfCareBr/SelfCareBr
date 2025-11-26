import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { AddressStreet } from './street.vo'

const VALID_STREET = 'Rua das Flores'
const INVALID_STREET_SHORT = 'Rua'
const INVALID_STREET_LONG = 'A'.repeat(101)

describe('Value object - AddressStreet', () => {
  test('deve aceitar uma rua válida', () => {
    const streetOrError = AddressStreet.create(VALID_STREET)

    expect(streetOrError.isRight()).toBeTruthy()
    expect(streetOrError.value).toBeInstanceOf(AddressStreet)

    const street = streetOrError.value as AddressStreet
    expect(street.value).toEqual(VALID_STREET)
  })

  test('deve aceitar uma rua com o tamanho mínimo', () => {
    const minStreet = 'Rua A'
    const streetOrError = AddressStreet.create(minStreet)

    expect(streetOrError.isRight()).toBeTruthy()
    expect(streetOrError.value).toBeInstanceOf(AddressStreet)

    const street = streetOrError.value as AddressStreet
    expect(street.value).toEqual(minStreet)
  })

  test('deve aceitar uma rua com o tamanho máximo', () => {
    const maxStreet = 'A'.repeat(100)
    const streetOrError = AddressStreet.create(maxStreet)

    expect(streetOrError.isRight()).toBeTruthy()
    expect(streetOrError.value).toBeInstanceOf(AddressStreet)

    const street = streetOrError.value as AddressStreet
    expect(street.value).toEqual(maxStreet)
  })

  test('não deve aceitar uma rua muito curta', () => {
    const streetOrError = AddressStreet.create(INVALID_STREET_SHORT)

    expect(streetOrError.isLeft()).toBeTruthy()
    expect(streetOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('não deve aceitar uma rua muito longa', () => {
    const streetOrError = AddressStreet.create(INVALID_STREET_LONG)

    expect(streetOrError.isLeft()).toBeTruthy()
    expect(streetOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('não deve aceitar uma rua com apenas espaços em branco', () => {
    const streetOrError = AddressStreet.create('   ')

    expect(streetOrError.isLeft()).toBeTruthy()
    expect(streetOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('não deve aceitar string vazia', () => {
    const streetOrError = AddressStreet.create('')

    expect(streetOrError.isLeft()).toBeTruthy()
    expect(streetOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('não deve criar um AddressStreet que não seja uma string', () => {
    const streetOrError = AddressStreet.create(123 as any)

    expect(streetOrError.isLeft()).toBeTruthy()
    expect(streetOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('deve remover espaços em branco nas extremidades', () => {
    const streetOrError = AddressStreet.create('  Rua das Flores  ')

    expect(streetOrError.isRight()).toBeTruthy()
    expect(streetOrError.value).toBeInstanceOf(AddressStreet)

    const street = streetOrError.value as AddressStreet
    expect(street.value).toEqual('Rua das Flores')
  })

  test('deve formatar para string corretamente', () => {
    const streetOrError = AddressStreet.create(VALID_STREET)

    expect(streetOrError.isRight()).toBeTruthy()
    expect(streetOrError.value).toBeInstanceOf(AddressStreet)

    const street = streetOrError.value as AddressStreet
    expect(street.toString()).toEqual(VALID_STREET)
  })
})
