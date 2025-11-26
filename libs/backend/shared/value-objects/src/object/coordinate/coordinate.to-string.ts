import { CoordinateType } from './coordinate.vo'

export function coordinateToString(value: CoordinateType): string {
  const latitude = value.latitude
  const longitude = value.longitude

  return `[${latitude},${longitude}]`
}
