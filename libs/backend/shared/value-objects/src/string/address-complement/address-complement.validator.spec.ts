import { isAddressComplementValid } from './address-complement.validator'

describe('AddressComplement Validator', () => {
  test('deve aceitar um complemento de endereço válido', () => {
    const complement = 'Apto 101'
    expect(isAddressComplementValid(complement)).toBeTruthy()
  })

  test('deve aceitar um complemento vazio', () => {
    const complement = ''
    expect(isAddressComplementValid(complement)).toBeTruthy()
  })

  test('deve aceitar um complemento com o tamanho máximo', () => {
    const complement = 'A'.repeat(100)
    expect(isAddressComplementValid(complement)).toBeTruthy()
  })

  test('não deve aceitar um complemento muito longo', () => {
    const complement = 'A'.repeat(101)
    expect(isAddressComplementValid(complement)).toBeFalsy()
  })

  test('deve aceitar um complemento com espaços', () => {
    const complement = 'Sala 201, Bloco B'
    expect(isAddressComplementValid(complement)).toBeTruthy()
  })

  test('deve aceitar um complemento com caracteres especiais', () => {
    const complement = 'Apto 101-A'
    expect(isAddressComplementValid(complement)).toBeTruthy()
  })

  test('deve aceitar um complemento com números', () => {
    const complement = 'Sala 123'
    expect(isAddressComplementValid(complement)).toBeTruthy()
  })

  test('deve aceitar um complemento com apenas um caractere', () => {
    const complement = 'A'
    expect(isAddressComplementValid(complement)).toBeTruthy()
  })
})
