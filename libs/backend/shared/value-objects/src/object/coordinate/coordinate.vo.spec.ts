import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { coordinateToString } from './coordinate.to-string'
import { Coordinate } from './coordinate.vo'

const VALID_COORDINATE = { latitude: -20.14417, longitude: -20.14417 }
const INVALID_COORDINATE = 'any'

describe('Value object - Coordinate', () => {
  test('Deve aceitar uma coordenada válida', () => {
    const coordinateOrError = Coordinate.create(VALID_COORDINATE)

    expect(coordinateOrError.isRight()).toBeTruthy()
    expect(coordinateOrError.value).toBeInstanceOf(Coordinate)

    const geographic = coordinateOrError.value as Coordinate
    expect(geographic.value).toEqual(VALID_COORDINATE)
  })

  test('Não deve aceitar uma coordenada inválida', () => {
    const coordinateOrError = Coordinate.create(INVALID_COORDINATE as any)

    expect(coordinateOrError.isLeft()).toBeTruthy()
    expect(coordinateOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar uma coordenada onde a latitude ou a longitude não seja um number', () => {
    const coordinateOrError = Coordinate.create({ latitude: '33333' as any, longitude: 33333 })

    expect(coordinateOrError.isLeft()).toBeTruthy()
    expect(coordinateOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const coordinateOrError = Coordinate.create(VALID_COORDINATE)

    expect(coordinateOrError.isRight()).toBeTruthy()
    expect(coordinateOrError.value).toBeInstanceOf(Coordinate)

    const geographic = coordinateOrError.value as Coordinate

    expect(geographic.toString()).toEqual(coordinateToString(VALID_COORDINATE))
  })
})
