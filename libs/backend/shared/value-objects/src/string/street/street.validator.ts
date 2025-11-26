export function isStreetValid(value: string): boolean {
  const MIN_LENGTH = 5
  const MAX_LENGTH = 100

  if (value.length < MIN_LENGTH || value.length > MAX_LENGTH) {
    return false
  }

  if (value.trim().length === 0) {
    return false
  }

  return true
}
