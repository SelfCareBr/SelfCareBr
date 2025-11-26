import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { AddressComplement } from './address-complement.vo'

const VALID_COMPLEMENT = 'Apto 101'
const INVALID_COMPLEMENT = 'A'.repeat(101)

describe('Value object - AddressComplement', () => {
  test('deve aceitar um complemento de endereço válido', () => {
    const complementOrError = AddressComplement.create(VALID_COMPLEMENT)

    expect(complementOrError.isRight()).toBeTruthy()
    expect(complementOrError.value).toBeInstanceOf(AddressComplement)

    const complement = complementOrError.value as AddressComplement
    expect(complement.value).toEqual(VALID_COMPLEMENT)
  })

  test('não deve aceitar um complemento vazio', () => {
    const complementOrError = AddressComplement.create('')

    expect(complementOrError.isLeft()).toBeTruthy()
    expect(complementOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('deve aceitar um complemento com o tamanho máximo', () => {
    const maxComplement = 'A'.repeat(100)
    const complementOrError = AddressComplement.create(maxComplement)

    expect(complementOrError.isRight()).toBeTruthy()
    expect(complementOrError.value).toBeInstanceOf(AddressComplement)

    const complement = complementOrError.value as AddressComplement
    expect(complement.value).toEqual(maxComplement)
  })

  test('não deve aceitar um complemento muito longo', () => {
    const complementOrError = AddressComplement.create(INVALID_COMPLEMENT)

    expect(complementOrError.isLeft()).toBeTruthy()
    expect(complementOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('não deve criar um AddressComplement que não seja uma string', () => {
    const complementOrError = AddressComplement.create(123 as any)

    expect(complementOrError.isLeft()).toBeTruthy()
    expect(complementOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('deve remover espaços em branco nas extremidades', () => {
    const complementOrError = AddressComplement.create('  Apto 101  ')

    expect(complementOrError.isRight()).toBeTruthy()
    expect(complementOrError.value).toBeInstanceOf(AddressComplement)

    const complement = complementOrError.value as AddressComplement
    expect(complement.value).toEqual('Apto 101')
  })

  test('deve formatar para string corretamente', () => {
    const complementOrError = AddressComplement.create(VALID_COMPLEMENT)

    expect(complementOrError.isRight()).toBeTruthy()
    expect(complementOrError.value).toBeInstanceOf(AddressComplement)

    const complement = complementOrError.value as AddressComplement
    expect(complement.toString()).toEqual(VALID_COMPLEMENT)
  })
})
