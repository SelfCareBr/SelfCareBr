import { CoordinateType } from './coordinate.vo'

export function isCoordinateValid(coordinate: CoordinateType) {
  if (!isCorrectlyStructure(coordinate)) return false

  return true
}

function isCorrectlyStructure(coordinate: CoordinateType) {
  const correctAmountOfProperties = Object.keys(coordinate).length === 2

  const latitudeTypeIsCorrectly =
    typeof coordinate.latitude == 'number' && !Number.isNaN(coordinate.latitude)

  const longitudeTypeIsCorrectly =
    typeof coordinate.longitude === 'number' && !Number.isNaN(coordinate.longitude)

  return latitudeTypeIsCorrectly && longitudeTypeIsCorrectly && correctAmountOfProperties
}
