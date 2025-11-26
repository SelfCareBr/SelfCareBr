export function isNeighborhoodValid(value: string): boolean {
  const MIN_LENGTH = 2
  const MAX_LENGTH = 60

  if (value.length < MIN_LENGTH || value.length > MAX_LENGTH) {
    return false
  }

  if (value.trim().length === 0) {
    return false
  }

  return true
}
