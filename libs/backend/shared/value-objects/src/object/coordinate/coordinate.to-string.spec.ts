import { coordinateToString } from './coordinate.to-string'

describe('coordinateToString', () => {
  test('Deve transformar em string no formato de coordenada com valores válidos', () => {
    const coordinateExample = {
      latitude: 30,
      longitude: -15,
    }

    const coordinate = coordinateToString(coordinateExample)
    expect(coordinate).toEqual(`[30,-15]`)
  })
})
