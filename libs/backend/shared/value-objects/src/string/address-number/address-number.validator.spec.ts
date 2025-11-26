import { isAddressNumberValid } from './address-number.validator'

describe('AddressNumber Validator', () => {
  test('deve aceitar um número de endereço válido', () => {
    const number = '123'
    expect(isAddressNumberValid(number)).toBeTruthy()
  })

  test('deve aceitar um número de endereço com o tamanho mínimo', () => {
    const number = '1'
    expect(isAddressNumberValid(number)).toBeTruthy()
  })

  test('deve aceitar um número de endereço com o tamanho máximo', () => {
    const number = 'A'.repeat(10)
    expect(isAddressNumberValid(number)).toBeTruthy()
  })

  test('não deve aceitar um número de endereço muito longo', () => {
    const number = 'A'.repeat(11)
    expect(isAddressNumberValid(number)).toBeFalsy()
  })

  test('não deve aceitar um número de endereço com apenas espaços em branco', () => {
    const number = '   '
    expect(isAddressNumberValid(number)).toBeFalsy()
  })

  test('não deve aceitar string vazia', () => {
    const number = ''
    expect(isAddressNumberValid(number)).toBeFalsy()
  })

  test('deve aceitar números com letras', () => {
    const number = '123A'
    expect(isAddressNumberValid(number)).toBeTruthy()
  })

  test('deve aceitar números com caracteres especiais válidos', () => {
    const number = '123-A'
    expect(isAddressNumberValid(number)).toBeTruthy()
  })

  test('deve aceitar números com espaços', () => {
    const number = '123 A'
    expect(isAddressNumberValid(number)).toBeTruthy()
  })

  test('deve aceitar números com barras', () => {
    const number = '123/A'
    expect(isAddressNumberValid(number)).toBeTruthy()
  })

  test('deve aceitar números com hashtag', () => {
    const number = '123#A'
    expect(isAddressNumberValid(number)).toBeTruthy()
  })

  test('deve aceitar números com símbolos de grau', () => {
    const number = '123°A'
    expect(isAddressNumberValid(number)).toBeTruthy()
  })

  test('não deve aceitar caracteres inválidos', () => {
    const number = '123@'
    expect(isAddressNumberValid(number)).toBeFalsy()
  })

  test('não deve aceitar caracteres especiais inválidos', () => {
    const number = '123&A'
    expect(isAddressNumberValid(number)).toBeFalsy()
  })
})
