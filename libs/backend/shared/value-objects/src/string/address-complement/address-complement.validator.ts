export function isAddressComplementValid(value: string): boolean {
  const MAX_LENGTH = 100

  if (value.length > MAX_LENGTH) {
    return false
  }

  return true
}
