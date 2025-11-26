import { isZipCodeValid } from './zip-code.validator'

describe('AddressZipCode Validator', () => {
  test('deve aceitar um CEP válido', () => {
    const zipCode = '12345678'
    expect(isZipCodeValid(zipCode)).toBeTruthy()
  })

  test('deve aceitar um CEP válido com formatação', () => {
    const zipCode = '12345-678'
    expect(isZipCodeValid(zipCode)).toBeTruthy()
  })

  test('deve aceitar um CEP válido com pontos', () => {
    const zipCode = '12345.678'
    expect(isZipCodeValid(zipCode)).toBeTruthy()
  })

  test('não deve aceitar um CEP com menos de 8 dígitos', () => {
    const zipCode = '1234567'
    expect(isZipCodeValid(zipCode)).toBeFalsy()
  })

  test('não deve aceitar um CEP com mais de 8 dígitos', () => {
    const zipCode = '123456789'
    expect(isZipCodeValid(zipCode)).toBeFalsy()
  })

  test('não deve aceitar um CEP com sequência de zeros', () => {
    const zipCode = '00000000'
    expect(isZipCodeValid(zipCode)).toBeFalsy()
  })

  test('não deve aceitar um CEP com sequência de uns', () => {
    const zipCode = '11111111'
    expect(isZipCodeValid(zipCode)).toBeFalsy()
  })

  test('não deve aceitar um CEP com sequência de noves', () => {
    const zipCode = '99999999'
    expect(isZipCodeValid(zipCode)).toBeFalsy()
  })

  test('deve aceitar um CEP válido com caracteres especiais', () => {
    const zipCode = '12.345-678'
    expect(isZipCodeValid(zipCode)).toBeTruthy()
  })

  test('deve aceitar um CEP válido com espaços', () => {
    const zipCode = '12345 678'
    expect(isZipCodeValid(zipCode)).toBeTruthy()
  })

  test('não deve aceitar string vazia', () => {
    const zipCode = ''
    expect(isZipCodeValid(zipCode)).toBeFalsy()
  })

  test('não deve aceitar string com apenas caracteres não numéricos', () => {
    const zipCode = 'abc-def'
    expect(isZipCodeValid(zipCode)).toBeFalsy()
  })
})
