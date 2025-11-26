import { isNeighborhoodValid } from './neighborhood.validator'

describe('AddressNeighborhood Validator', () => {
  test('deve aceitar um bairro válido', () => {
    const neighborhood = 'Centro'
    expect(isNeighborhoodValid(neighborhood)).toBeTruthy()
  })

  test('deve aceitar um bairro com o tamanho mínimo', () => {
    const neighborhood = 'AB'
    expect(isNeighborhoodValid(neighborhood)).toBeTruthy()
  })

  test('deve aceitar um bairro com o tamanho máximo', () => {
    const neighborhood = 'A'.repeat(60)
    expect(isNeighborhoodValid(neighborhood)).toBeTruthy()
  })

  test('não deve aceitar um bairro muito curto', () => {
    const neighborhood = 'A'
    expect(isNeighborhoodValid(neighborhood)).toBeFalsy()
  })

  test('não deve aceitar um bairro muito longo', () => {
    const neighborhood = 'A'.repeat(61)
    expect(isNeighborhoodValid(neighborhood)).toBeFalsy()
  })

  test('não deve aceitar um bairro com apenas espaços em branco', () => {
    const neighborhood = '   '
    expect(isNeighborhoodValid(neighborhood)).toBeFalsy()
  })

  test('não deve aceitar string vazia', () => {
    const neighborhood = ''
    expect(isNeighborhoodValid(neighborhood)).toBeFalsy()
  })

  test('não deve aceitar string com apenas um espaço', () => {
    const neighborhood = ' '
    expect(isNeighborhoodValid(neighborhood)).toBeFalsy()
  })

  test('deve aceitar bairros com espaços no meio', () => {
    const neighborhood = 'Vila Nova'
    expect(isNeighborhoodValid(neighborhood)).toBeTruthy()
  })

  test('deve aceitar bairros com caracteres especiais', () => {
    const neighborhood = 'São João'
    expect(isNeighborhoodValid(neighborhood)).toBeTruthy()
  })

  test('deve aceitar bairros com números', () => {
    const neighborhood = 'Vila 123'
    expect(isNeighborhoodValid(neighborhood)).toBeTruthy()
  })
})
