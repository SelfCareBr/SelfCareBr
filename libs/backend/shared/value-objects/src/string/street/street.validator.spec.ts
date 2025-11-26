import { isStreetValid } from './street.validator'

describe('AddressStreet Validator', () => {
  test('deve aceitar uma rua válida', () => {
    const street = 'Rua das Flores'
    expect(isStreetValid(street)).toBeTruthy()
  })

  test('deve aceitar uma rua com o tamanho mínimo', () => {
    const street = 'Rua A'
    expect(isStreetValid(street)).toBeTruthy()
  })

  test('deve aceitar uma rua com o tamanho máximo', () => {
    const street = 'A'.repeat(100)
    expect(isStreetValid(street)).toBeTruthy()
  })

  test('não deve aceitar uma rua muito curta', () => {
    const street = 'Rua'
    expect(isStreetValid(street)).toBeFalsy()
  })

  test('não deve aceitar uma rua muito longa', () => {
    const street = 'A'.repeat(101)
    expect(isStreetValid(street)).toBeFalsy()
  })

  test('não deve aceitar uma rua com apenas espaços em branco', () => {
    const street = '   '
    expect(isStreetValid(street)).toBeFalsy()
  })

  test('não deve aceitar string vazia', () => {
    const street = ''
    expect(isStreetValid(street)).toBeFalsy()
  })

  test('não deve aceitar string com apenas um espaço', () => {
    const street = ' '
    expect(isStreetValid(street)).toBeFalsy()
  })

  test('deve aceitar uma rua com espaços no meio', () => {
    const street = 'Rua das Flores e Margaridas'
    expect(isStreetValid(street)).toBeTruthy()
  })

  test('deve aceitar uma rua com caracteres especiais', () => {
    const street = 'Rua São João'
    expect(isStreetValid(street)).toBeTruthy()
  })

  test('deve aceitar uma rua com números', () => {
    const street = 'Rua 15 de Novembro'
    expect(isStreetValid(street)).toBeTruthy()
  })
})
