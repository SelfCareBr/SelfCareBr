export function isPriceRangeValid(value: number): boolean {
  const MIN_RANGE = 1
  const MAX_RANGE = 5

  return Number.isInteger(value) && value >= MIN_RANGE && value <= MAX_RANGE
}
