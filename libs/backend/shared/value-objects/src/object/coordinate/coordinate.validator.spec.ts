import { isCoordinateValid } from './coordinate.validator'

describe('Coordinate Validator', () => {
  test('Deve validar se o coordinate não é de uma estrutura diferente da CoordinateType', () => {
    const coordinate = { latitude: 5, nome: 'Thiago' }
    expect(isCoordinateValid(coordinate as any)).toBeFalsy()
  })

  test('Deve validar se as propriedades respeitam a tipagem', () => {
    const coordinate = { latitude: 5, longitude: '2' }
    expect(isCoordinateValid(coordinate as any)).toBeFalsy()
  })

  test('Deve validar se o objeto possui a quantidade correta de propriedades', () => {
    const coordinate = { latitude: 5, longitude: 2, name: 'teste' }
    expect(isCoordinateValid(coordinate as any)).toBeFalsy()
  })
})
