export function isDescriptionValid(value: string): boolean {
  const MIN_LENGTH = 10
  const MAX_LENGTH = 1000

  if (value.length < MIN_LENGTH || value.length > MAX_LENGTH) {
    return false
  }

  if (value.trim().length === 0) {
    return false
  }

  return true
}
